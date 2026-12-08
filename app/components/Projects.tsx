import Reveal from './ui/reveal'
import SectionHeading from './ui/section-heading'

type Project = {
  href: string
  kind: string
  title: string
  description: string
  tech: string[]
  highlights?: string[]
  note?: string
}

const projects: Project[] = [
  {
    href: 'https://github.com/KarlisKocins/homeassistant-addon-rustplusplus',
    kind: 'Home Assistant add-on',
    note: '★ most-starred',
    title: 'rustplusplus',
    description:
      'Bridges the Rust+ companion app to Discord, with quality-of-life features layered on top. Packaged as a container so it installs like any other add-on.',
    tech: ['JavaScript', 'Docker', 'Home Assistant'],
    highlights: [
      'Rust+ events pushed into Discord channels',
      'Smart-device control from in-game to HA',
      'Runs as a supervised container add-on',
    ],
  },
  {
    href: 'https://github.com/KarlisKocins/tarkov-raidbrief',
    kind: 'Home Assistant add-on',
    title: 'tarkov-raidbrief',
    description:
      'A per-map raid brief for Escape from Tarkov, built from live TarkovTracker progress: what to carry in, which keys you need, what to bring out and what to do there.',
    tech: ['Python', 'Home Assistant'],
  },
  {
    href: 'https://github.com/KarlisKocins/AutoWeb',
    kind: 'Web app',
    note: 'in progress',
    title: 'AutoWeb',
    description:
      'Booking and management for car repair workshops: calendar scheduling, service management, user accounts and an admin dashboard behind it.',
    tech: ['Next.js', 'React', 'PostgreSQL'],
  },
  {
    href: 'https://github.com/KarlisKocins/Integracijas-Lemumu-Pienemsanas-Riks',
    kind: 'Thesis work',
    title: 'Integration Decision Tool',
    description:
      'Weighted multi-criteria analysis for choosing a system integration strategy — custom criteria and weights, normalisation, radar charts and comparison reports.',
    tech: ['Python', 'Flask', 'NumPy'],
  },
  {
    href: 'https://github.com/KarlisKocins/BackupSimulator',
    kind: 'Teaching tool',
    title: 'BackupSimulator',
    description:
      'A browser simulator for comparing full, incremental and differential backups, and seeing what each costs in time and storage.',
    tech: ['JavaScript', 'HTML', 'CSS'],
  },
]

const Projects = () => (
  <section id="work" aria-labelledby="work-heading" className="mx-auto max-w-shell scroll-mt-24 px-6 pb-24 md:px-14">
    <SectionHeading
      id="work-heading"
      lv="Darbi"
      en="selected work"
      aside={
        <a
          href="https://github.com/KarlisKocins?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="label thread-link mb-1"
        >
          All repositories ↗
        </a>
      }
    />

    <ol>
      {projects.map((project, index) => (
        <li key={project.href}>
          <Reveal delay={0.04 * index}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 border-b border-line py-8 sm:gap-x-8 lg:grid-cols-[88px_minmax(0,1fr)_minmax(0,1.25fr)_150px] lg:items-baseline lg:gap-x-10"
            >
              <span className="row-span-3 font-display text-[40px] leading-none text-red lg:row-span-1 lg:text-5xl" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="label mb-2 text-mute">
                  {project.kind}
                  {project.note && <span className="text-red"> · {project.note}</span>}
                </p>
                <h3 className="font-display text-[30px] leading-[1.05] transition-colors group-hover:text-red lg:text-[34px]">
                  {project.title}
                  <span className="ml-2 inline-block text-xl text-red opacity-0 transition-[opacity,transform] group-hover:translate-x-1 group-hover:opacity-100" aria-hidden="true">
                    ↗
                  </span>
                </h3>
              </div>
              <div className="text-pretty text-[17px] text-mute">
                <p>{project.description}</p>
                {project.highlights && (
                  <ul className="mt-4 space-y-1.5 text-[15px]">
                    {project.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span className="text-red" aria-hidden="true">
                          ◆
                        </span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="label text-[11px] leading-relaxed text-mute lg:text-right">{project.tech.join(' · ')}</p>
            </a>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
)

export default Projects
