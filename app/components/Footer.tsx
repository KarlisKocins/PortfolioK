import WovenBand from './ui/woven-band'

const Footer = () => (
  <footer>
    <WovenBand
      phrase="Paldies"
      className="h-[52px] sm:h-[64px]"
      label="A woven band generated from the word paldies, Latvian for thank you."
    />
    <div className="mx-auto flex max-w-shell flex-col justify-between gap-2 px-6 py-6 font-mono text-xs text-mute sm:flex-row md:px-14">
      <span>© 2026 Kārlis Kociņš</span>
      <span>
        The band above is woven from <i lang="lv">paldies</i> — thank you.
      </span>
    </div>
  </footer>
)

export default Footer
