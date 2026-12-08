import { motifFor, MOTIF_SIZE } from '../../lib/weave'

type SignProps = {
  letter: string
  className?: string
}

/** A single woven sign, used as a section marker. Decorative. */
const Sign = ({ letter, className }: SignProps) => {
  const motif = motifFor(letter)
  return (
    <svg
      viewBox={`0 0 ${MOTIF_SIZE} ${MOTIF_SIZE}`}
      className={className}
      aria-hidden="true"
      shapeRendering="crispEdges"
    >
      {motif.flatMap((row, y) =>
        row.map((on, x) => (on ? <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} fill="currentColor" /> : null)),
      )}
    </svg>
  )
}

export default Sign
