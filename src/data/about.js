/*
 * About page content (Figma "About" 342:6317, "About - Tablet" 729:2929,
 * "About - Phone" 729:3141). Edit text and images here; the components only
 * lay them out.
 *
 * Rich text: a paragraph is a list of pieces. A plain string is regular text,
 * { b: '...' } is bold.
 */
import headshot from '../assets/about/headshot.avif'
import cardF1 from '../assets/about/card-f1.avif'
import cardBlindBox from '../assets/about/card-blind-box.avif'
import cardPiano from '../assets/about/card-piano.avif'
import colorPink from '../assets/about/color-pink.svg'
import colorGreen from '../assets/about/color-green.svg'
import colorYellow from '../assets/about/color-yellow.svg'

export const intro = {
  // "nice to " in green, "meet you!" in pink
  title: ['nice to ', 'meet you!'],
  paragraphs: [
    [
      "I'm Danica, a second-year at UC Davis studying ",
      { b: 'Cognitive Science' },
      '. I love bringing ideas to life through ',
      { b: 'user-centered designs.' },
    ],
    [
      'Beyond design, you can find me ',
      { b: 'crocheting' },
      ' something cozy, ',
      { b: 'embroidering' },
      ' flowers onto everything, or playing ',
      { b: 'piano' },
      "! I'm drawn to anything that lets me make something with my hands.",
    ],
    ["I'm always excited to connect with other designers—let's", { b: ' create something together! ' }, ':-)'],
  ],
  headshot: {
    src: headshot,
    width: 1578, // the original upload (sharp up to ~790px wide at 2x)
    height: 2366,
    alt: 'Danica smiling under the trees, in a gingham top with pink streaks in her hair',
    cursorLabel: 'Hello! :-)', // shown in the custom cursor over the photo
  },
}

export const cardsSection = {
  title: 'flip the cards!',
  /*
   * `fit` places the photo the way Figma crops it, in % of the photo box
   * (omit it to cover the box).
   */
  cards: [
    {
      id: 'f1',
      image: { src: cardF1, width: 994, height: 1314, alt: 'Danica and her twin sister posing by the track at COTA', fit: { width: '111.94%', height: '131.32%', left: '-11.94%', top: '-17.89%' } },
      front: 'I’m an avid Formula 1 fan!',
      back: "My dad took me and my sister (yes, we're twins! 👯‍♀️) to COTA (in Texas!) to watch the race for our 18th birthday (I'm a Verstappen fan). 🏎️💨",
    },
    {
      id: 'blind-box',
      image: { src: cardBlindBox, width: 872, height: 1018, alt: 'A shelf of blind-box figures and Sonny Angels', fit: { width: '99.13%', height: '100%', left: '0.07%', top: '0' } },
      front: 'I’m a blind-box addict...',
      back: "I have 30+ Sonny Angels (a collection that's still growing), and I love collecting washi tape and stationery! 😛",
    },
    {
      id: 'piano',
      image: { src: cardPiano, width: 878, height: 1016, alt: 'Close-up of the keys of a white piano' },
      front: 'I love playing piano!',
      back: "I play mainly classical pieces (my fav piece is Liebestraum No. 3 🫶), and I've been playing for ~15 years!",
    },
  ],
}

// tilt: each shape's hover angle (from the original site: +5, -5, +10 deg).
export const palette = {
  swatches: ['var(--color-pink-petal)', 'var(--color-green-moss)', 'var(--color-gold-sunshine)'],
  colors: [
    { name: 'yarn ball pink', tilt: '5deg', reason: 'thoughtful details in everything i make', color: 'var(--color-pink-petal)', icon: colorPink },
    { name: 'arboretum green', tilt: '-5deg', reason: 'many walks & much love for the davis arb <3', color: 'var(--color-green-moss)', icon: colorGreen },
    { name: 'mango yellow', tilt: '10deg', reason: "creativity that's ripe for the picking!", color: 'var(--color-gold-amber)', icon: colorYellow },
  ],
}

/** The browser tab above the favorites and BeReals. */
export const tabs = { title: 'tabs i currently have open:' }
