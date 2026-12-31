/**
 * Play page project popups, from the Figma frames HackDavis (454:10057),
 * CodeLab (469:1361), DWIB (469:1429) and Hobbies (500:1400).
 *
 * Images: `src` is a path inside src/assets/play/ (drop new files there).
 * `w` and `h` are the size the image is drawn at in Figma (desktop px); the
 * gallery keeps that shape and scales it to fit. `src: null` draws a gray
 * placeholder box of that size until a real image is ready.
 *
 * `galleryImageSize: 'large'` (optional): every carousel and row becomes one
 * sideways-scrolling strip of big images (about 2.5 per row on desktop,
 * ~1.4 on tablet and phone) in a wider popup. ProjectPopup.css sizes them
 * with --gallery-image-height / --gallery-item-width.
 *
 * Gallery sections, by `layout`:
 *   video     a looping recording, full width: `video` is '<project>/<name>' in
 *             public/videos/ (no extension), `image` its first frame and alt text
 *   bento     HackDavis: `main` (stacked, left) and `side` (tall, right)
 *   carousel  a row that scrolls sideways; optional `hint` ("Scroll this way! →")
 *   rows      `rows`: lines of images, side by side
 *   masonry   `columns`: photo columns, top to bottom
 */
const files = import.meta.glob('../assets/play/**/*.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
})

/** Image entry: path in src/assets/play/ (or null), drawn size, alt text. */
function img(path, w, h, alt, extra) {
  const src = path ? files[`../assets/play/${path}`] : null
  if (path && !src) console.warn(`playProjects: missing image src/assets/play/${path}`)
  return { src, w, h, alt, ...extra }
}

export const playProjects = [
  {
    id: 'codelab',
    tile: 'codelab',
    title: 'CodeLab',
    role: 'Graphics Lead',
    roleColor: { bg: 'var(--color-pink-soft)', fg: 'var(--color-pink-deep)' },
    blurb: 'Currently designing recruitment and Instagram graphics using Figma.',
    galleryImageSize: 'large',
    gallery: [
      {
        heading: 'Fall quarter client reveal.',
        hint: 'Scroll this way! →',
        layout: 'carousel',
        images: [
          img('codelab/fall-cover.png', 205, 238, 'Fall quarter clients cover'),
          img('codelab/fall-google.png', 205, 238, 'Google client reveal'),
          img('codelab/fall-ibm.png', 205, 238, 'IBM client reveal'),
          img('codelab/fall-surf-ai.png', 205, 238, 'Surf AI client reveal'),
          img('codelab/fall-tech-interactive.png', 205, 238, 'Tech Interactive client reveal'),
        ],
      },
      {
        heading: 'Final presentation.',
        layout: 'carousel',
        images: [
          img('codelab/final-cover.png', 190, 238, 'Product showcase cover'),
          img('codelab/final-slide-2.png', 190, 238, 'Product showcase details'),
          img('codelab/final-industry-speakers.png', 190, 238, 'Industry speakers'),
          img('codelab/final-speaker-1.png', 190, 238, 'Guest speaker'),
          img('codelab/final-speaker-2.png', 190, 238, 'Guest speaker'),
        ],
      },
      {
        heading: 'Misc posts & assets I’ve been designing. :-)',
        layout: 'carousel',
        images: [
          img('codelab/misc-hawaiian-fundraiser.png', 190, 238, 'Tim’s Hawaiian fundraiser post'),
          img('codelab/misc-layout.png', 199, 238, 'Post layout'),
          img('codelab/misc-icon-ideas.png', 220, 238, 'Icon ideas'),
          img('codelab/misc-recruitment-sketch.png', 190, 238, 'Recruitment sketch'),
          img('codelab/misc-more-design-assets.png', 220, 238, 'More design assets'),
        ],
      },
    ],
  },
  {
    id: 'hackdavis',
    tile: 'hackdavis',
    title: 'HackDavis',
    role: 'UI/UX Design Director',
    roleColor: { bg: 'var(--color-gold-amber)', fg: 'var(--color-gold-butter)' },
    blurb:
      'Leading UI/UX direction for the 2026 hackathon, from the registration site to internal tools, all made in Figma. :-)',
    gallery: [
      {
        heading: 'The application hackers fill out.',
        layout: 'video',
        video: 'hackdavis/admissions-application',
        image: img('hackdavis/admissions-application.jpg', 1920, 1246, 'HackDavis application, from entering an email to submitting', { framed: true }),
      },
      {
        heading: 'The dashboard our team reviews them in.',
        layout: 'video',
        video: 'hackdavis/admissions-dashboard',
        image: img('hackdavis/admissions-dashboard.jpg', 1920, 1246, 'Admissions dashboard, sorting applicants and filtering by status', { framed: true }),
      },
      {
        layout: 'bento',
        main: [
          img('hackdavis/lily-pad-scene.png', 414, 304, 'Lily pad scene illustration', { framed: true }),
          img('hackdavis/camera-illustration.png', 414, 252, 'Camera illustration'),
        ],
        side: img('hackdavis/stamp-illustration.png', 342, 574, 'Stamp illustration'),
      },
    ],
  },
  {
    id: 'dwib',
    tile: 'dwib',
    title: 'Davis Women in Business',
    titleLines: ['Davis Women', 'in Business'],
    titleSize: 'small',
    role: 'Graphic Designer',
    roleColor: { bg: 'var(--color-green-leaf)', fg: 'var(--color-green-moss)' },
    blurb: 'Designed recruitment graphics for the club’s Instagram using ProCreate.',
    galleryImageSize: 'large',
    gallery: [
      {
        heading: 'Winter recruitment graphics.',
        layout: 'rows',
        rows: [
          [
            img('dwib/winter-illustration-sheet.png', 324, 225, 'Winter recruitment illustration sheet'),
            img('dwib/find-comfort-in-the-cold.png', 208, 260, 'Find comfort in the cold post'),
            img('dwib/no-place-like-home.png', 208, 260, 'There’s no place like home post'),
          ],
        ],
      },
      {
        heading: 'OWN IT Festival & Conference graphics.',
        layout: 'rows',
        rows: [[img('dwib/own-it-illustration-sheet.png', 344, 239.218, 'OWN IT illustration sheet')]],
      },
      {
        heading: 'Spring recruitment graphics.',
        layout: 'rows',
        rows: [
          [img('dwib/spring-illustration-sheet.png', 344, 239.218, 'Spring recruitment illustration sheet')],
          [
            img('dwib/a-journey-worth-taking.png', 246, 308, 'A journey worth taking post'),
            img('dwib/spring-info-session.png', 247, 309, 'Spring info session post'),
            img('dwib/application-deadline.png', 247, 309, 'Application deadline post'),
          ],
        ],
      },
    ],
  },
  {
    id: 'hobbies',
    tile: 'hobbies',
    title: 'made with love <3',
    name: 'Hobbies', // for the tile's label ("Open Hobbies project")
    titleSize: 'small',
    role: 'personal projects',
    roleColor: { bg: 'var(--color-pink-soft)', fg: 'var(--color-pink-petal)' },
    blurb: 'Crocheted, embroidered, journaled, and everything in between.',
    gallery: [
      {
        layout: 'masonry',
        columns: [
          [
            img('hobbies/01-lily-pond-hoop.jpg', 248, 265.963, 'Lily pond embroidery hoop'),
            img('hobbies/06-sunflower-crochet.jpg', 248, 330.667, 'Sunflower crochet'),
            img('hobbies/09-blue-ribbon-collage.jpg', 248, 330.667, 'Blue ribbon collage'),
            img('hobbies/11-sunflower-hoop.jpg', 248, 264.765, 'Sunflower embroidery hoop'),
            img('hobbies/14-white-floral-hoop.jpg', 248, 259.135, 'White floral embroidery hoop'),
            img('hobbies/17-purple-embroidered-journal.jpg', 248, 361.755, 'Purple embroidered journal'),
            img('hobbies/20-journal-spread-peaches.jpg', 248, 305.04, 'Journal spread with peaches'),
            img('hobbies/23-blue-landscape-hoop.jpg', 248, 263.572, 'Blue landscape embroidery hoop'),
            img('hobbies/26-black-and-white-scarf.jpg', 248, 330.667, 'Black and white scarf'),
            img('hobbies/29-blue-collage.jpg', 248, 286.951, 'Blue collage'),
          ],
          [
            img('hobbies/02-blue-floral-hoop.jpg', 248, 260.028, 'Blue floral embroidery hoop'),
            img('hobbies/05-crochet-bunny.jpg', 248, 330.667, 'Crochet bunny'),
            img('hobbies/08-embroidered-journal.jpg', 248, 330.667, 'Embroidered journal'),
            img('hobbies/10-green-ribbon-collage.jpg', 248, 295.981, 'Green ribbon collage'),
            img('hobbies/15-pink-and-grey-scarf.jpg', 248, 330.667, 'Pink and grey scarf'),
            img('hobbies/18-journal-spread-may.jpg', 248, 330.667, 'May journal spread'),
            img('hobbies/21-daisy-hoop.jpg', 248, 256.532, 'Daisy embroidery hoop'),
            img('hobbies/24-blue-bouquet-hoop.jpg', 248, 254.972, 'Blue bouquet embroidery hoop'),
            img('hobbies/27-crochet-plush.jpg', 248, 330.667, 'Crochet plush'),
            img('hobbies/30-pink-floral-collage.jpg', 248, 330.667, 'Pink floral collage'),
          ],
          [
            img('hobbies/03-hot-air-balloon-hoop.jpg', 248, 257.819, 'Hot air balloon embroidery hoop'),
            img('hobbies/04-lavender-hoop.jpg', 248, 273.594, 'Lavender embroidery hoop'),
            img('hobbies/07-crochet-duck.jpg', 248, 398.044, 'Crochet duck'),
            img('hobbies/12-floral-wreath-hoop.jpg', 248, 252.187, 'Floral wreath embroidery hoop'),
            img('hobbies/13-pink-floral-hoop.jpg', 248, 263.572, 'Pink floral embroidery hoop'),
            img('hobbies/16-scarf-detail.jpg', 248, 330.667, 'Scarf detail'),
            img('hobbies/19-journal-spread-coffee.jpg', 248, 330.667, 'Coffee journal spread'),
            img('hobbies/22-woodland-hoop.jpg', 248, 247.516, 'Woodland embroidery hoop'),
            img('hobbies/25-crochet-frog.jpg', 248, 330.667, 'Crochet frog'),
            img('hobbies/28-black-and-white-collage.jpg', 248, 267.166, 'Black and white collage'),
          ],
        ],
      },
    ],
  },
]

export const projectById = Object.fromEntries(playProjects.map((p) => [p.id, p]))
