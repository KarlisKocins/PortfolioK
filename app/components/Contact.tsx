import Reveal from './ui/reveal'
import SectionHeading from './ui/section-heading'

const details = [
  { label: 'Phone', value: '+371 27 090 500', href: 'tel:+37127090500' },
  { label: 'GitHub', value: 'KarlisKocins', href: 'https://github.com/KarlisKocins', external: true },
  { label: 'LinkedIn', value: 'Kārlis Kociņš', href: 'https://www.linkedin.com/in/karlis-kocins-888bb4336/', external: true },
  { label: 'X', value: '@kocins36', href: 'https://x.com/kocins36', external: true },
  { label: 'Based in', value: 'Mārupe, Latvia' },
]

const Contact = () => (
  <section id="contact" aria-labelledby="contact-heading" className="mx-auto max-w-shell scroll-mt-24 px-6 pb-28 pt-8 md:px-14">
    <SectionHeading id="contact-heading" lv="Kontakti" en="contact" />
    <div className="mt-10 grid grid-cols-1 gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
      <Reveal>
        <p className="mb-8 max-w-[30ch] text-pretty text-[22px] leading-[1.45]">
          Open to full-stack work, freelance projects and open source — especially anything that ends
          up running in someone&apos;s house.
        </p>
        <a
          href="mailto:kocins36@gmail.com"
          className="thread-link break-all font-display text-[clamp(1.9rem,4.2vw,3.4rem)] leading-none sm:break-normal"
        >
          kocins36@gmail.com
        </a>
        <p className="label mt-5 text-mute" lang="lv">
          Raksti angliski vai latviski — write in English or Latvian.
        </p>
      </Reveal>

      <Reveal delay={0.1}>
        <dl className="border-t border-ink">
          {details.map((detail) => (
            <div key={detail.label} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
              <dt className="label text-[11px] text-mute">{detail.label}</dt>
              <dd className="text-[17px]">
                {detail.href ? (
                  <a
                    href={detail.href}
                    target={detail.external ? '_blank' : undefined}
                    rel={detail.external ? 'noopener noreferrer' : undefined}
                    className="thread-link"
                  >
                    {detail.value}
                  </a>
                ) : (
                  detail.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </div>
  </section>
)

export default Contact
