import Reveal from './ui/reveal'
import SectionHeading from './ui/section-heading'

const groups = [
  { title: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'HTML & CSS', 'Bash'] },
  { title: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Radix UI · Vite'] },
  { title: 'Backend & data', items: ['Node.js', 'PostgreSQL', 'Prisma', 'Flask', 'NumPy'] },
  { title: 'Infrastructure', items: ['Docker', 'Linux', 'Git · GitHub Actions', 'Vercel', 'Home Assistant'] },
]

/** Rules only between columns: two across on small screens, four from `lg`. */
const columnRule = (index: number) =>
  index % 2 === 1 ? 'border-l border-line pl-6 lg:pl-8' : index > 0 ? 'lg:border-l lg:border-line lg:pl-8' : ''

const Stack = () => (
  <section id="stack" aria-labelledby="stack-heading" className="mx-auto max-w-shell scroll-mt-24 px-6 py-24 md:px-14">
    <SectionHeading id="stack-heading" lv="Rīki" en="stack" />
    <div className="mt-10 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
      {groups.map((group, index) => (
        <Reveal key={group.title} delay={0.05 * index}>
          <div className={`h-full pr-4 ${columnRule(index)}`}>
            <h3 className="label mb-5 text-red">{group.title}</h3>
            <ul className="space-y-1.5 text-[19px]">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      ))}
    </div>
  </section>
)

export default Stack
