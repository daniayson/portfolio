/**
 * The Play page garden, from the Figma frames "Play" (330:5110, 1440),
 * "Play - Tablet" (730:3130, 768) and "Play - Phone" (730:3441, 390).
 *
 * Tile types: leaves, clover, flower, sparkle-flower (decoration) and
 * codelab, hackdavis, dwib, hobbies (projects: they open a popup).
 * Change the order or swap types here; the grid lays itself out from it.
 */

/** Desktop and tablet: 8 x 5 tiles around the welcome card. */
export const GARDEN_GRID = {
  cols: 8,
  rows: 5,
  // The welcome card's cells (1-based, like CSS grid lines).
  welcome: { col: 3, row: 2, cols: 4, rows: 3 },
  // Row by row, left to right, skipping the welcome card's cells.
  tiles: [
    // row 1
    'leaves', 'clover', 'codelab', 'hackdavis', 'dwib', 'hobbies', 'clover', 'leaves',
    // row 2
    'flower', 'sparkle-flower', 'sparkle-flower', 'flower',
    // row 3
    'leaves', 'clover', 'clover', 'leaves',
    // row 4
    'flower', 'sparkle-flower', 'sparkle-flower', 'flower',
    // row 5
    'leaves', 'clover', 'flower', 'sparkle-flower', 'leaves', 'flower', 'clover', 'leaves',
  ],
}

/**
 * Wide screens: decorative columns added on both sides of the 8 x 5 block.
 *
 * The Figma frame's side columns already alternate two columns, mirrored
 * around the centre: column 1 (and 8) goes leaves / flower, column 2 (and 7)
 * clover / sparkle flower, each starting and ending on leaves or clover. The
 * pattern carries on outward from the block's edge, so the column just
 * outside column 1 is a clover column, then a leaves column, and so on. The
 * top and bottom rows carry on too (leaves, clover, leaves, ...), and no tile
 * touches one of the same type or colour.
 */
export const GARDEN_SIDE_COLUMNS = [
  ['clover', 'sparkle-flower', 'clover', 'sparkle-flower', 'clover'], // 1st, 3rd, ... column out
  ['leaves', 'flower', 'leaves', 'flower', 'leaves'], // 2nd, 4th, ... column out
]

/**
 * The tile `distance` columns outside the 8-column block (1 = right next to
 * it), on either side, at `row` (1-based). Both sides use it, so they mirror.
 */
export function getSideTile(row, distance) {
  const column = GARDEN_SIDE_COLUMNS[(distance - 1) % GARDEN_SIDE_COLUMNS.length]
  return column[(row - 1) % column.length]
}

/** Phone: 4 columns, two rows of tiles, the welcome card, two more rows. */
export const GARDEN_PHONE = {
  cols: 4,
  top: ['leaves', 'flower', 'clover', 'sparkle-flower', 'codelab', 'hackdavis', 'dwib', 'hobbies'],
  bottom: ['clover', 'leaves', 'flower', 'sparkle-flower', 'flower', 'sparkle-flower', 'clover', 'leaves'],
}

export const WELCOME = {
  kicker: 'hi! welcome to',
  title: ['danica’s', 'garden'],
  body: 'wander through my just-for-fun projects! :-)',
}
