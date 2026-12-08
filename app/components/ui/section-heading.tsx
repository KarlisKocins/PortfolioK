import Reveal from './reveal'
import Sign from './sign'

type SectionHeadingProps = {
  /** Latvian name of the section; its first letter picks the woven sign. */
  lv: string
  en: string
  id: string
  aside?: React.ReactNode
}

const SectionHeading = ({ lv, en, id, aside }: SectionHeadingProps) => (
  <Reveal>
    <div className="mb-4 flex flex-wrap items-end justify-between gap-x-8 gap-y-3 border-t-2 border-ink pt-5">
      <h2 id={id} className="flex items-center gap-4 font-display text-[34px] leading-none sm:text-[44px]">
        <Sign letter={lv[0]} className="h-7 w-7 shrink-0 text-red sm:h-8 sm:w-8" />
        <span>
          {lv} <span className="text-mute">— {en}</span>
        </span>
      </h2>
      {aside}
    </div>
  </Reveal>
)

export default SectionHeading
