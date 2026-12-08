import { lettersOf, motifFor, MOTIF_SIZE } from '../../lib/weave'

type WovenBandProps = {
  /** The phrase the band is woven from. Each letter becomes one sign. */
  phrase: string
  /** How many signs to weave; the phrase repeats to fill them. */
  repeats?: number
  /** A letter whose signs should stand out, if any. */
  highlight?: string | null
  /** Draws the signs in one after another, left to right. */
  animate?: boolean
  className?: string
  label: string
}

const UNIT = MOTIF_SIZE + 3 // a sign plus the zig-zag gap between signs
const ROWS = 13

const WovenBand = ({ phrase, repeats = 26, highlight = null, animate = false, className, label }: WovenBandProps) => {
  const letters = lettersOf(phrase)
  const cols = repeats * UNIT

  const border: JSX.Element[] = []
  for (let x = 0; x < cols; x++) {
    border.push(<rect key={`t${x}`} x={x} y={0} width={1} height={1} />)
    border.push(<rect key={`b${x}`} x={x} y={ROWS - 1} width={1} height={1} />)
    if (x % 2 === 0) {
      border.push(<rect key={`t2${x}`} x={x} y={1} width={1} height={1} />)
      border.push(<rect key={`b2${x}`} x={x} y={ROWS - 2} width={1} height={1} />)
    }
  }

  const signs = Array.from({ length: repeats }, (_, i) => {
    const letterIndex = i % letters.length
    const motif = motifFor(letters[letterIndex])
    const ox = i * UNIT + 1
    const isHighlighted = highlight != null && letters[letterIndex] === highlight
    return (
      <g
        key={i}
        className={[
          'transition-colors duration-300',
          isHighlighted ? 'text-ink' : 'text-red',
          animate ? 'animate-weave opacity-0' : '',
        ].join(' ')}
        style={animate ? { animationDelay: `${120 + i * 45}ms` } : undefined}
      >
        {motif.flatMap((row, y) =>
          row.map((on, x) =>
            on ? <rect key={`${x}-${y}`} x={ox + x} y={3 + y} width={1} height={1} fill="currentColor" /> : null,
          ),
        )}
        {/* zig-zag between signs */}
        {Array.from({ length: MOTIF_SIZE }, (_, k) => (
          <rect key={`z${k}`} x={ox + MOTIF_SIZE + (k % 2) + 0.5} y={3 + k} width={1} height={1} className="fill-red" />
        ))}
      </g>
    )
  })

  return (
    <div className={`overflow-hidden ${className ?? ''}`}>
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 ${cols} ${ROWS}`}
        shapeRendering="crispEdges"
        className="block h-full w-auto max-w-none fill-red"
        style={{ aspectRatio: `${cols} / ${ROWS}` }}
      >
        {border}
        {signs}
      </svg>
    </div>
  )
}

export default WovenBand
