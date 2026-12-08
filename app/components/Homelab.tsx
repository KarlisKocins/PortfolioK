import Reveal from './ui/reveal'
import SectionHeading from './ui/section-heading'

const areas = [
  {
    title: 'Home Assistant',
    items: [
      'Installed and configured from scratch',
      'Smart switches, lights and sensors integrated',
      'Remote access and mobile notifications',
      'Energy monitoring and optimisation',
    ],
  },
  {
    title: 'Devices & automations',
    items: [
      'Zigbee and Wi-Fi devices paired and tuned',
      'Morning, night and presence-based routines',
      'Motion and door sensors for security',
      'Voice assistant and scene control',
    ],
  },
  {
    title: 'Network',
    badge: 'CompTIA Network+',
    items: [
      'Two managed switches installed and configured',
      'VLAN trunking: internet + IPTV over one cable',
      'Segmentation for security and performance',
      'Switch management, monitoring, troubleshooting',
    ],
  },
  {
    title: 'Add-on development',
    items: [
      'Two published Home Assistant add-ons',
      'Containerised with Docker, supervised install',
      'External APIs bridged into the HA event bus',
      'Vaultwarden and other community add-ons run locally',
    ],
  },
]

const Homelab = () => (
  <section id="homelab" aria-labelledby="homelab-heading" className="scroll-mt-24 bg-paper-deep">
    <div className="mx-auto max-w-shell px-6 py-24 md:px-14">
      <SectionHeading id="homelab-heading" lv="Mājas tīkls" en="homelab" />
      <Reveal>
        <p className="mb-12 mt-8 max-w-[46ch] text-pretty font-display text-[26px] leading-[1.25] sm:text-[32px]">
          Everything below runs in my own house in Mārupe. It&apos;s where I learn the parts of the stack a
          web project alone doesn&apos;t teach.
        </p>
      </Reveal>

      <div className="grid grid-cols-1 gap-x-14 md:grid-cols-2">
        {areas.map((area, index) => (
          <Reveal key={area.title} delay={0.05 * index}>
            <div className="border-t border-ink/70 py-7">
              <h3 className="mb-4 flex flex-wrap items-baseline gap-x-3 text-xl font-medium">
                {area.title}
                {area.badge && <span className="label text-[11px] text-red">{area.badge}</span>}
              </h3>
              <ul className="space-y-2 text-[16px] text-mute">
                {area.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="text-red" aria-hidden="true">
                      ◆
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </section>
)

export default Homelab
