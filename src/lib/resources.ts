// Free study resources for Edexcel IGCSE and IAL, gathered from around the web.
// Every link opens someone else's site or folder; none of it is hosted here.

export type ResourceLevel = 'IGCSE' | 'IAL'

export type Resource = {
  name: string
  note?: string
  levels: ResourceLevel[]
  links: { label: string; href: string }[]
}

export type ResourceGroup = { id: string; title: string; hint: string; items: Resource[] }

const BOTH: ResourceLevel[] = ['IGCSE', 'IAL']
const open = (href: string) => ({ label: 'Open', href })

export const RESOURCE_GROUPS: ResourceGroup[] = [
  {
    id: 'drives',
    title: 'Drives and folders',
    hint: 'Shared folders with notes, papers and books, kept by students.',
    items: [
      {
        name: 'Aeth_en',
        note: 'Full resource drives with nearly everything.',
        levels: BOTH,
        links: [
          { label: 'IGCSE drive', href: 'https://drive.google.com/drive/folders/1G96_PG3jFzGBzhFjrWfMQVJOh1mcOA_x' },
          { label: 'IAL drive', href: 'https://drive.google.com/drive/mobile/folders/1qpY-sGR9iinJbnquB53hx8pLk49pyxd1?usp=drive_link' },
          { label: 'Discord', href: 'https://discord.com/users/722715192051499048' },
        ],
      },
      {
        name: 'Resourceful',
        note: 'Resource drives for both levels.',
        levels: BOTH,
        links: [
          { label: 'IGCSE drive', href: 'https://drive.google.com/drive/folders/12zAshqXL2RDx8ayYcJTEsErVdcQtu1Bq' },
          { label: 'IAL drive', href: 'https://drive.google.com/drive/u/0/folders/1NQwoKCYjTaq4TZi2Ut-MC5BRt9tZxKXb' },
          { label: 'Discord', href: 'https://discord.gg/kBbeYfGpef' },
        ],
      },
      {
        name: 'Fred',
        note: 'Resource drives for both levels.',
        levels: BOTH,
        links: [
          { label: 'IGCSE drive', href: 'https://drive.google.com/drive/folders/1VQ7A6Cq2OoLDSMA1crvtgfRS7XS68dSc' },
          { label: 'IAL drive', href: 'https://drive.google.com/drive/folders/1atJN5BC2dil7JqqbGtJx9KwB4cq9_qlq' },
          { label: 'Discord', href: 'https://discord.com/users/1268627542131085342' },
        ],
      },
      {
        name: 'The IGCSE Workaholics',
        note: 'One drive for IGCSE and IAL.',
        levels: BOTH,
        links: [
          { label: 'Drive', href: 'https://drive.google.com/drive/folders/1xw1KY9nrWbLvcg3YaLLTALSYMZjUarrH' },
          { label: 'Telegram', href: 'https://t.me/+7UiR1fXW_zg5YzQ0' },
          { label: 'Discord', href: 'https://discord.gg/FDWvKqMGrd' },
        ],
      },
      { name: 'All Edexcel textbooks', note: 'The textbooks for every subject.', levels: BOTH, links: [open('https://mega.nz/folder/ZwsWyYjY#HiApTEMBw0g32dtqOB9h-A')] },
      { name: 'IAL Further Pure Maths drive', note: 'Everything for A Level Further Maths.', levels: ['IAL'], links: [open('https://drive.google.com/drive/folders/1o3ZyygD9oosd8nLqIhccTH1tHfl5L7Sa')] },
      { name: 'Edexcel AEA past papers', note: 'Advanced Extension Award maths papers. Very hard.', levels: ['IAL'], links: [open('https://drive.google.com/drive/mobile/folders/1Vt9p-2RL7I7clq-PFFQ2gEi28BcFjzA5?usp=drive_link')] },
    ],
  },
  {
    id: 'topicals',
    title: 'Topicals',
    hint: 'Past paper questions sorted by topic.',
    items: [
      { name: 'Myat Hein Htet topicals', note: 'IGCSE questions by topic.', levels: ['IGCSE'], links: [open('https://drive.google.com/drive/folders/1EqqZ-r7HrDT7iSZFft4YVDTN9dkMPPNS')] },
      {
        name: 'NeutrinoPrep topicals',
        note: 'Well organised topicals for both levels.',
        levels: BOTH,
        links: [
          { label: 'Drive', href: 'https://drive.google.com/drive/folders/13F7rLTeR-goK7sgkm8qsIebCnYbU_zME' },
          { label: 'Telegram', href: 'https://t.me/Neutrino_Prep' },
          { label: 'Telegram 2', href: 'https://t.me/Neutrino_Prep2' },
        ],
      },
      { name: 'Mr Faruk maths topicals', levels: ['IAL'], links: [open('https://drive.google.com/drive/folders/149pxQLzQqRv9efyaaVyKZgLpatsZN4Qu')] },
      { name: 'Exam Mate', note: 'Search past paper questions by topic.', levels: BOTH, links: [open('https://www.exam-mate.com/topicalpastpapers')] },
      { name: 'Rocket Revise', note: 'Topicals for every IAL subject.', levels: ['IAL'], links: [open('https://rocketrevise.com/a-level-edexcel-ial/')] },
    ],
  },
  {
    id: 'notes',
    title: 'Notes and revision',
    hint: 'Revision notes, crash plans and slides.',
    items: [
      { name: 'IITian Academy', note: 'Detailed notes for every A Level subject.', levels: ['IAL'], links: [open('https://www.iitianacademy.com/edexcel-international-a-level/')] },
      {
        name: 'Papermunch',
        note: 'Crash plans and revision notes.',
        levels: BOTH,
        links: [{ label: 'Site', href: 'https://papermunch.org/' }, { label: 'Discord', href: 'https://discord.gg/jKvKTbsXAm' }],
      },
      { name: 'Ric Maths', note: 'An older but large maths collection.', levels: ['IAL'], links: [open('https://sites.google.com/rochester-college.org.uk/ricmaths/home')] },
      {
        name: 'CookYourIGCSEs',
        note: 'Exam-focused revision notes.',
        levels: ['IGCSE'],
        links: [
          { label: 'Site', href: 'https://cookyourexams.gumroad.com/?section=XtQVFsiQSh_zMPpDECTY8Q%3D%3D' },
          { label: 'Discord', href: 'https://discord.gg/6ZQDY2fhaQ' },
        ],
      },
      { name: 'Stride101', note: 'Revision notes for both levels.', levels: BOTH, links: [open('https://sites.google.com/view/stride101/home?authuser=0')] },
      { name: 'Dr Frost maths slides', note: 'Good for teaching yourself maths.', levels: ['IAL'], links: [open('https://drive.google.com/drive/folders/1yXQOBzaKZMs0G8r_joxg0AATvRNJ2xMk')] },
    ],
  },
  {
    id: 'tools',
    title: 'Other tools',
    hint: 'More sites that help with revision.',
    items: [
      { name: 'Edexcel Finder', note: 'Search across past papers.', levels: ['IAL'], links: [open('https://finder.alevels.me/')] },
      { name: 'GradBound', note: 'Raw marks to UMS.', levels: ['IAL'], links: [open('https://gradbound.vercel.app/')] },
      { name: 'Lockin Revision', note: 'Make your own AI-generated practice papers.', levels: ['IAL'], links: [open('https://lockin-revision.com/')] },
    ],
  },
  {
    id: 'youtube',
    title: 'YouTube channels',
    hint: 'Video lessons, worked examples and revision.',
    items: [
      { name: 'Pla Academy', levels: BOTH, links: [open('https://www.youtube.com/@plaacademy')] },
      { name: 'Science Shorts', levels: BOTH, links: [open('https://www.youtube.com/@ScienceShorts')] },
      { name: 'Mr Hassaan Maths', note: 'Complete maths video lessons (a Drive folder).', levels: ['IAL'], links: [open('https://drive.google.com/drive/folders/1NdcJdjkNy67kIYZiCZ_Ze5xY78SAlYJt')] },
      { name: 'Mathematics Beautiful', levels: BOTH, links: [open('https://www.youtube.com/@Mathematics_Beautiful')] },
      { name: 'Exam Solutions', note: 'Step by step maths tutorials and worked examples.', levels: ['IAL'], links: [open('https://www.youtube.com/@ExamSolutions_Maths')] },
      { name: 'Exam Essentials', levels: BOTH, links: [open('https://www.youtube.com/channel/UC4qJbWvplEpYsKdc5X1hd9w')] },
      { name: 'IAL Edexcel Brilliant Biology', note: 'Biology revision topic by topic.', levels: ['IAL'], links: [open('https://www.youtube.com/channel/UCTq91OS11cPGowcCHJy2RxQ')] },
      { name: 'A-level Maths Tutorials', note: 'Maths and Further Maths.', levels: ['IAL'], links: [open('https://www.youtube.com/@alevelmathstutorials')] },
      { name: 'Alan Lin', note: 'Physics, Chemistry and Biology revision.', levels: ['IGCSE'], links: [open('https://www.youtube.com/@alan-lin-mm')] },
      { name: 'Physics Online', note: 'The whole Physics syllabus, explained visually.', levels: ['IAL'], links: [open('https://www.youtube.com/channel/UCZzatyx-xC-Dl_VVUVHYDYw')] },
      { name: 'Miss Natalie', levels: BOTH, links: [open('https://www.youtube.com/channel/UCisk3cEqEpvISUjpxyF3WUw')] },
      { name: 'Aravinth Lessons', note: 'In-depth Mechanics and Physics lessons.', levels: ['IAL'], links: [open('https://www.youtube.com/@aravinthphysicsmathslesson5111')] },
    ],
  },
  {
    id: 'communities',
    title: 'Communities',
    hint: 'Places to ask questions and find more.',
    items: [
      {
        name: 'Eduvance',
        note: 'A study community with a Discord server.',
        levels: BOTH,
        links: [{ label: 'Discord', href: 'https://discord.gg/eduvance-community-983670206889099264' }, { label: 'Site', href: 'https://www.eduvance.au/' }],
      },
      { name: 'MedDude', note: 'A Discord study server.', levels: BOTH, links: [{ label: 'Discord', href: 'https://discord.gg/meddude-860585474947416126' }] },
      { name: 'r/Edexcel', note: 'The unofficial Edexcel subreddit.', levels: BOTH, links: [open('https://www.reddit.com/r/Edexcel/')] },
      { name: 'Nerd Community', note: 'The largest Bangladeshi Facebook group for IGCSE and IAL.', levels: BOTH, links: [open('https://www.facebook.com/groups/NerdCommunity011235813')] },
    ],
  },
  {
    id: 'papers',
    title: 'Past paper sites',
    hint: 'More places to download papers and mark schemes.',
    items: [
      {
        name: 'Automate Papers',
        note: 'The best of the past paper sites.',
        levels: BOTH,
        links: [{ label: 'Site', href: 'https://automatepapers.com/' }, { label: 'Discord', href: 'https://discord.com/invite/xkhTmHWv3' }],
      },
      {
        name: 'Paperlords',
        note: 'Heavy on ads and pop-ups.',
        levels: BOTH,
        links: [{ label: 'Site', href: 'https://www.paperlords.org/' }, { label: 'Discord', href: 'https://discord.com/invite/UkkQCZzbAu' }],
      },
      {
        name: 'British Student Room',
        note: 'Many ads.',
        levels: BOTH,
        links: [{ label: 'Site', href: 'https://britishstudentroom.com/' }, { label: 'Telegram', href: 'https://t.me/s/britishstudentroom' }],
      },
      { name: 'Elevare', note: 'Similar to Automate Papers.', levels: BOTH, links: [open('https://elevareisonline.com/papers')] },
      { name: 'SaveMyExams', note: 'Mirrors the official Pearson archive.', levels: BOTH, links: [open('https://www.savemyexams.com/past-papers/edexcel/')] },
      { name: 'Shawon Notes', note: 'Many older papers. No longer updated.', levels: BOTH, links: [open('https://www.shawonnotes.com/')] },
      { name: 'XtremePapers', note: 'No longer updated.', levels: BOTH, links: [open('https://papers.xtremepape.rs/index.php?dirpath=./Edexcel')] },
      { name: 'Physics & Maths Tutor', note: 'No longer updated.', levels: BOTH, links: [open('https://www.physicsandmathstutor.com/past-papers/')] },
    ],
  },
]
