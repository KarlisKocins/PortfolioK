/**
 * The woven band ("josta") is generated, not drawn.
 *
 * In Latvian folk weaving every person is said to have their own sign hidden in the belt.
 * Here each letter becomes a 7×7 motif: the letter's code point is hashed into bits, the bits
 * fill one quarter of the grid, and the quarter is mirrored both ways — the same four-fold
 * symmetry the signs in a Lielvārde belt have. Same letter, same sign, every time.
 */

export type Motif = boolean[][]

export const MOTIF_SIZE = 7

export function motifFor(letter: string): Motif {
  const codePoint = letter.codePointAt(0) ?? 0
  const bits = Math.imul(codePoint, 2654435761) >>> 0
  const grid: Motif = Array.from({ length: MOTIF_SIZE }, () => Array(MOTIF_SIZE).fill(false))

  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      // Leave the corners open so every sign reads as a diamond.
      if (x + y < 2) continue
      const on = ((bits >>> ((y * 4 + x) % 32)) & 1) === 1
      const mx = MOTIF_SIZE - 1 - x
      const my = MOTIF_SIZE - 1 - y
      grid[y][x] = grid[y][mx] = grid[my][x] = grid[my][mx] = on
    }
  }
  grid[3][3] = true
  return grid
}

/** Letters of a phrase, without spaces, upper-cased the way they'd be woven. */
export const lettersOf = (phrase: string) => [...phrase.toLocaleUpperCase('lv').replace(/\s+/g, '')]

/** Each letter as its 8-bit (or wider) binary code, for the caption under the band. */
export const binaryOf = (phrase: string) =>
  lettersOf(phrase)
    .map((letter) => (letter.codePointAt(0) ?? 0).toString(2).padStart(8, '0'))
    .join(' ')
