import './ComingSoonTag.css'

// Shapes and placement from Figma, Home frame, "Coming soon (no card)" 1038:7443.
const PAPER_EDGE =
  'M65.6 0C56.4 0 51.5 4 51 12.1C42.3 13.7 34.7 18 29.8 24.3C24.9 30.5 23 38.1 24.7 45.5C17.6 47.2 11.3 50.8 6.9 55.8C2.4 60.8 0 66.9 0 73.1C0 79.4 2.4 85.4 6.9 90.4C11.3 95.4 17.6 99.1 24.7 100.8C23 108.1 24.9 115.8 29.8 122C34.7 128.2 42.3 132.6 51 134.2C51.5 142.2 56.4 146.2 65.6 146.2H343.1C353.7 146.2 358.9 141.8 358.9 132.9V13.4C358.9 4.5 353.7 0 343.1 0Z'
const PAPER_HOLE =
  'M42 73.1C42 79.1 36.2 83.9 29.2 83.9C22.1 83.9 16.4 79.1 16.4 73.1C16.4 67.2 22.1 62.3 29.2 62.3C36.2 62.3 42 67.2 42 73.1Z'
const STRING_BACK = 'M71.07 40.79C61.29 26.16 37.98-1.81 14.66.09C6.39.73 1.13 5.82 0 12.17'
const STRING_FRONT = 'M72.85 29.88C53.3 36.24 23.21 34.97 8.17 21.62C1.41 15.26-.85 6.99.28 0'

const CIRCLE_FLOWER =
  'M43.1983 48.5919C32.5515 45.8515 24.6847 36.1867 24.6847 24.6847C24.6847 11.0518 35.7366 0 49.3695 0C63.0024 0 74.0542 11.0518 74.0542 24.6847C74.0542 36.1867 66.1875 45.8515 55.5407 48.5919V67.0037C62.4123 56.3915 74.3559 49.3695 87.9394 49.3695H98.739V60.1691C98.739 81.4705 81.4705 98.739 60.1691 98.739H38.5699C17.2685 98.739 0 81.4705 0 60.1691V49.3695H10.7996C24.3831 49.3695 36.3267 56.3915 43.1983 67.0037V48.5919ZM49.3695 18.5136C45.9611 18.5136 43.1983 21.2763 43.1983 24.6847C43.1983 28.0932 45.9611 30.8559 49.3695 30.8559C52.7779 30.8559 55.5407 28.0932 55.5407 24.6847C55.5407 21.2763 52.7779 18.5136 49.3695 18.5136Z'
const POINTED_FLOWER =
  'M24.7586 0C38.1379 0.0687804 47.2414 8.73511 50 22.6287C52.7586 8.73511 61.8621 0.0687804 75.2414 0C77.8621 17.1263 71.2414 35.9721 50 38.4482C28.7586 35.9721 22.1379 17.1263 24.7586 0ZM100 24.6922C99.931 38.0356 91.2414 47.1146 77.3103 49.8658C91.2414 52.617 99.931 61.696 100 75.0394C82.8276 77.6531 63.931 71.0501 61.4483 49.8658C63.931 28.6814 82.8276 22.0785 100 24.6922ZM75.2414 99.7316C61.8621 99.6628 52.7586 90.9964 50 77.1028C47.2414 90.9964 38.1379 99.6628 24.7586 99.7316C22.1379 82.6052 28.7586 63.7594 50 61.2833C71.2414 63.7594 77.8621 82.6052 75.2414 99.7316ZM0 75.0394C0.0689655 61.696 8.75862 52.617 22.6897 49.8658C8.75862 47.1146 0.0689655 38.0356 0 24.6922C17.1724 22.0785 36.069 28.6814 38.5517 49.8658C36.069 71.0501 17.1724 77.6531 0 75.0394ZM56.2069 49.8658C56.2069 53.3048 53.4483 56.056 50 56.056C46.5517 56.056 43.7931 53.3048 43.7931 49.8658C43.7931 46.4268 46.5517 43.6755 50 43.6755C53.4483 43.6755 56.2069 46.4268 56.2069 49.8658Z'
const SPARKLE_FLOWER =
  'M25 25C25 11.193 36.193 0 50 0C63.807 0 75 11.193 75 25C88.807 25 100 36.193 100 50C100 63.807 88.807 75 75 75C75 88.807 63.807 100 50 100C36.193 100 25 88.807 25 75C11.193 75 0 63.807 0 50C0 36.193 11.193 25 25 25ZM75 50C61.193 50 50 38.807 50 25C50 38.807 38.807 50 25 50C38.807 50 50 61.193 50 75C50 61.193 61.193 50 75 50Z'

const c = (name) => `var(--color-${name})`

/**
 * A tilted decor block: `size` wide, its shape drawn in a `box`-wide square and
 * clipped to the corners. `turn` is how far it turns on hover.
 */
function Block({ id, matrix, size, box, bg, fg, shape, turn }) {
  const r = (box * 20) / 123
  return (
    <g className="coming-soon__block" style={{ '--turn': turn }}>
      <g transform={`matrix(${matrix}) scale(${size / box})`}>
        <clipPath id={id}>
          <rect width={box} height={box} rx={r} />
        </clipPath>
        <rect width={box} height={box} rx={r} style={{ fill: bg }} />
        <path d={shape} clipPath={`url(#${id})`} style={{ fill: fg }} />
      </g>
    </g>
  )
}

/**
 * The fourth spot in the project grid: a paper tag saying more projects are on
 * the way. It swings a little on hover. Not a link, since there is nothing to open yet.
 */
export default function ComingSoonTag() {
  return (
    <div className="coming-soon">
      <svg className="coming-soon__art" viewBox="0 0 480 300" role="img" aria-label="…and more projects coming soon!">
        <g className="coming-soon__swing">
          {/* The frame has 90px of empty space above the tag. */}
          <g transform="translate(0 -90)">
            <path className="coming-soon__string" transform="matrix(.981 -.192 .227 .974 8.706 248.566)" d={STRING_BACK} />
            <path className="coming-soon__paper" transform="matrix(.981 -.192 .227 .974 40.938 210.64)" fillRule="evenodd" d={PAPER_EDGE + PAPER_HOLE} />
            <path className="coming-soon__string" transform="matrix(.981 -.192 .227 .974 11.194 260.476)" d={STRING_FRONT} />
            <Block id="tag-circle-flower" matrix=".965 -.262 .262 .965 374.162 170.222" size={50.1} box={98.739} bg={c('green-moss')} fg={c('green-leaf')} shape={CIRCLE_FLOWER} turn="-8deg" />
            <Block id="tag-pointed-flower" matrix=".927 -.375 .375 .927 78.315 333.975" size={55.3} box={100} bg={c('pink-petal')} fg={c('pink-blush')} shape={POINTED_FLOWER} turn="12deg" />
            <g className="coming-soon__text">
              <text transform="matrix(.978 -.208 .208 .978 107.285 235.261)" y="27">
                ...&amp; more <tspan className="coming-soon__accent">projects</tspan>
              </text>
              <text transform="matrix(.978 -.208 .208 .978 115.531 272.655)" y="27">coming soon!</text>
            </g>
            <Block id="tag-sparkle-flower" matrix=".953 .303 -.303 .953 361.307 98.326" size={60.4} box={100} bg={c('gold-amber')} fg={c('gold-butter')} shape={SPARKLE_FLOWER} turn="10deg" />
          </g>
        </g>
        {/* What the pointer has to be over: the tag's resting outline. It stays
            put, so the moving tag can't slip out from under the pointer. */}
        <g className="coming-soon__hit" transform="translate(0 -90)">
          <path transform="matrix(.981 -.192 .227 .974 40.938 210.64)" d={PAPER_EDGE} />
          <rect transform="matrix(.965 -.262 .262 .965 374.162 170.222)" width="50.1" height="50.1" rx="8.1" />
          <rect transform="matrix(.927 -.375 .375 .927 78.315 333.975)" width="55.3" height="55.3" rx="9" />
          <rect transform="matrix(.953 .303 -.303 .953 361.307 98.326)" width="60.4" height="60.4" rx="9.8" />
        </g>
      </svg>
    </div>
  )
}
