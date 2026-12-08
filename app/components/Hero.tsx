'use client'

import { useState } from 'react'
import WovenBand from './ui/woven-band'
import Reveal from './ui/reveal'
import { binaryOf, lettersOf } from '../lib/weave'

const NAME = 'Kārlis Kociņš'

const facts = [
  {
    term: 'Now',
    detail: (
      <>
        <a href="https://github.com/KarlisKocins/AutoWeb" target="_blank" rel="noopener noreferrer" className="thread-link">
          AutoWeb
        </a>{' '}
        — bookings for car workshops
      </>
    ),
  },
  { term: 'Stack', detail: 'Next.js · TypeScript · Node · PostgreSQL' },
  { term: 'House', detail: 'Home Assistant · Zigbee · VLANs · Docker' },
  { term: 'Cert', detail: 'CompTIA Network+' },
  { term: 'Study', detail: 'BSc Datorsistēmas, Riga Technical University' },
]

/**
 * The hero's name is split into letters; hovering one lights up every sign in the band that
 * was woven from it (and every other copy of that letter), so the "this pattern is my name"
 * idea can be seen, not just read.
 */
const Hero = () => {
  const [active, setActive] = useState<number | null>(null)
  const letters = lettersOf(NAME)
  const [first, last] = NAME.split(' ')

  let letterIndex = 0
  // Letters of the (red) surname turn ink when active; the first name's turn red.
  const renderWord = (word: string, activeClass: string) =>
    [...word].map((char) => {
      const index = letterIndex++
      return (
        <span
          key={index}
          onMouseEnter={() => setActive(index)}
          onMouseLeave={() => setActive(null)}
          className={`transition-colors duration-200 ${active !== null && letters[active] === letters[index] ? activeClass : ''}`}
        >
          {char}
        </span>
      )
    })

  return (
    <section id="top" aria-labelledby="hero-name" className="scroll-mt-24">
      <WovenBand
        phrase={NAME}
        highlight={active === null ? null : letters[active]}
        animate
        className="h-[86px] sm:h-[120px] lg:h-[130px]"
        label={`A red woven band. Each of its ${letters.length} signs is generated from one letter of the name Kārlis Kociņš.`}
      />

      <div className="mx-auto grid max-w-shell grid-cols-1 gap-12 px-6 pb-20 pt-14 md:px-14 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-16 lg:pb-28 lg:pt-20">
        <div>
          <p className="label mb-7 text-red">Mārupe, Latvija · 56.9° N 24.0° E</p>
          <h1 id="hero-name" aria-label={NAME} className="font-display text-[clamp(4.5rem,19vw,9.5rem)] leading-[0.88] tracking-[-0.02em]">
            <span aria-hidden="true" className="block">
              {renderWord(first, 'text-red')}
            </span>
            <span aria-hidden="true" className="block text-red">
              {renderWord(last, 'text-ink')}
            </span>
          </h1>
          <p className="mt-16 max-w-[34ch] text-pretty text-[22px] leading-[1.45] lg:text-2xl">
            I write web apps and wire up the house they run in. Next.js on one side; Zigbee, VLANs and
            Home Assistant on the other. I like the projects where the two meet.
          </p>
        </div>

        <Reveal delay={0.15}>
          <aside className="border-l border-ink pl-6 sm:pl-8">
            <p className="mb-4 text-pretty text-base text-mute">
              In Latvian folk weaving, every person has their own sign hidden in the belt. The band above
              is mine: each sign is woven from one letter of my name.{' '}
              <span className="hidden lg:inline">Hover a letter to find its sign.</span>
            </p>
            <p className="mb-8 break-all font-mono text-[11px] leading-[1.8] text-red" aria-hidden="true">
              {binaryOf('Kārlis')}
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2.5 text-base">
              {facts.map((fact) => (
                <div key={fact.term} className="contents">
                  <dt className="label pt-[5px] text-[11px] text-mute">{fact.term}</dt>
                  <dd>{fact.detail}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </Reveal>
      </div>
    </section>
  )
}

export default Hero
