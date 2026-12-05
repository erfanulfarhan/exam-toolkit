import { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, Search } from 'lucide-react'
import { Card, Chip, SectionTitle, Segmented } from '@/components/ui'
import { RESOURCE_GROUPS, type Resource, type ResourceLevel } from '@/lib/resources'

type LevelFilter = 'all' | ResourceLevel

export function ResourcesPage() {
  const [level, setLevel] = useState<LevelFilter>('all')
  const [query, setQuery] = useState('')

  const groups = useMemo(() => {
    const q = query.trim().toLowerCase()
    const keep = (r: Resource) =>
      (level === 'all' || r.levels.includes(level)) &&
      (!q || `${r.name} ${r.note ?? ''}`.toLowerCase().includes(q))
    return RESOURCE_GROUPS.map((g) => ({ ...g, items: g.items.filter(keep) })).filter((g) => g.items.length)
  }, [level, query])

  const count = groups.reduce((n, g) => n + g.items.length, 0)

  return (
    <>
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8"
      >
        <h1 className="font-display text-3xl sm:text-[2.5rem] font-bold tracking-tight leading-[1.1]">
          Free{' '}
          <span className="bg-gradient-to-r from-[#FCD34D] via-[#FDBA74] to-[#FB7185] bg-clip-text text-transparent">
            resources
          </span>
        </h1>
        <p className="text-muted mt-3 max-w-2xl leading-relaxed">
          Drives, topicals, notes, channels and communities for Edexcel IGCSE and IAL, in one place.
          Every link opens in a new tab on someone else's site.
        </p>
      </motion.section>

      <div className="flex flex-wrap items-center gap-3 mb-8">
        <Segmented<LevelFilter>
          id="resource-level"
          tone="amber"
          value={level}
          onChange={setLevel}
          options={[
            { value: 'all', label: 'All' },
            { value: 'IGCSE', label: 'IGCSE' },
            { value: 'IAL', label: 'IAL' },
          ]}
        />
        <label className="relative flex-1 min-w-[12rem] max-w-sm">
          <span className="sr-only">Search resources</span>
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search, e.g. topicals, physics"
            className="w-full h-12 rounded-2xl bg-black/30 border border-line pl-10 pr-3 text-sm outline-none focus:border-white/30"
          />
        </label>
        <p className="text-sm text-muted">{count} resources</p>
      </div>

      {groups.length === 0 && <p className="text-muted py-12 text-center">Nothing matches that search.</p>}

      <div className="space-y-10">
        {groups.map((g) => (
          <section key={g.id} aria-labelledby={`res-${g.id}`}>
            <div id={`res-${g.id}`}>
              <SectionTitle title={g.title} hint={g.hint} />
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {g.items.map((r) => (
                <ResourceCard key={r.name} resource={r} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  )
}

function ResourceCard({ resource: r }: { resource: Resource }) {
  return (
    <Card className="p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-semibold leading-snug">{r.name}</h3>
        <div className="flex gap-1 shrink-0">
          {r.levels.map((l) => (
            <Chip key={l} className="text-muted">
              {l}
            </Chip>
          ))}
        </div>
      </div>
      {r.note && <p className="text-sm text-muted leading-relaxed">{r.note}</p>}
      <div className="flex flex-wrap gap-2 mt-auto pt-1">
        {r.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 h-9 px-3 rounded-xl border border-line bg-white/[.05] text-sm font-semibold hover:bg-white/[.1] transition-colors"
          >
            {link.label} <ArrowUpRight size={14} />
          </a>
        ))}
      </div>
    </Card>
  )
}
