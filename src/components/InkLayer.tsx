import { useEffect, useRef } from 'react'

export type InkTool = 'off' | 'pen' | 'highlight' | 'eraser'

/** One stroke, in the page's own PDF units so it stays put at any zoom. */
export type Stroke = { tool: 'pen' | 'highlight'; points: number[] }

const STYLE = {
  pen: { color: '#DC2626', width: 1.4, alpha: 1 },
  highlight: { color: '#FACC15', width: 11, alpha: 0.35 },
} as const

/**
 * A transparent canvas over one page of the question paper. With a tool picked
 * it takes the pointer, so you can write, highlight or rub out; otherwise it
 * lets clicks and scrolling pass straight through to the paper.
 */
export function InkLayer({
  width, height, scale, top = 0, tool, strokes, onChange,
}: {
  width: number
  height: number
  /** CSS pixels per PDF unit. */
  scale: number
  /** PDF units clipped off the top of the page, when only a band is shown. */
  top?: number
  tool: InkTool
  strokes: Stroke[]
  onChange: (strokes: Stroke[]) => void
}) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const live = useRef<Stroke | null>(null)

  const draw = (extra?: Stroke | null) => {
    const el = canvas.current
    if (!el) return
    const dpr = window.devicePixelRatio || 1
    if (el.width !== Math.round(width * dpr)) el.width = Math.round(width * dpr)
    if (el.height !== Math.round(height * dpr)) el.height = Math.round(height * dpr)
    const ctx = el.getContext('2d')
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, width, height)
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    for (const s of extra ? [...strokes, extra] : strokes) {
      const style = STYLE[s.tool]
      ctx.globalAlpha = style.alpha
      ctx.strokeStyle = style.color
      ctx.lineWidth = style.width * scale
      ctx.beginPath()
      for (let i = 0; i < s.points.length; i += 2) {
        const x = s.points[i] * scale
        const y = (s.points[i + 1] - top) * scale
        if (i === 0) ctx.moveTo(x, y)
        else ctx.lineTo(x, y)
      }
      if (s.points.length === 2) ctx.lineTo(s.points[0] * scale + 0.01, (s.points[1] - top) * scale)
      ctx.stroke()
    }
    ctx.globalAlpha = 1
  }

  useEffect(() => { draw() }, [strokes, width, height, scale, top])

  const at = (e: React.PointerEvent): [number, number] => {
    const r = e.currentTarget.getBoundingClientRect()
    return [(e.clientX - r.left) / scale, (e.clientY - r.top) / scale + top]
  }

  const erase = (x: number, y: number) => {
    const reach = 8 / scale
    const keep = strokes.filter((s) => {
      for (let i = 0; i < s.points.length; i += 2) {
        if (Math.hypot(s.points[i] - x, s.points[i + 1] - y) < reach + STYLE[s.tool].width / 2) return false
      }
      return true
    })
    if (keep.length !== strokes.length) onChange(keep)
  }

  const down = (e: React.PointerEvent) => {
    if (tool === 'off') return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    const [x, y] = at(e)
    if (tool === 'eraser') { erase(x, y); return }
    live.current = { tool, points: [x, y] }
    draw(live.current)
  }
  const move = (e: React.PointerEvent) => {
    if (tool === 'off' || !(e.buttons & 1)) return
    const [x, y] = at(e)
    if (tool === 'eraser') { erase(x, y); return }
    if (!live.current) return
    live.current.points.push(x, y)
    draw(live.current)
  }
  const up = () => {
    if (live.current) onChange([...strokes, live.current])
    live.current = null
  }

  return (
    <canvas
      ref={canvas}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      className="absolute inset-0"
      style={{
        width, height,
        pointerEvents: tool === 'off' ? 'none' : 'auto',
        touchAction: tool === 'off' ? 'auto' : 'none',
        cursor: tool === 'eraser' ? 'cell' : tool === 'off' ? 'default' : 'crosshair',
      }}
    />
  )
}
