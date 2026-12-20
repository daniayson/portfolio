// UC Davis Campus Recreation case study (Figma 421:8276). Text is verbatim from Figma (typos included);
// **bold** marks Raleway Bold. Image sizes: w/h at 1440, t = Tablet frame box, p = Phone frame box.
import banner from '../../assets/case-studies/campus-rec/banner.avif'
import originalHome from '../../assets/case-studies/campus-rec/original-home.avif'
import originalLocation from '../../assets/case-studies/campus-rec/original-location.avif'
import originalList from '../../assets/case-studies/campus-rec/original-list.avif'
import finalHome from '../../assets/case-studies/campus-rec/final-home.avif'
import finalHours from '../../assets/case-studies/campus-rec/final-hours.avif'
import finalReservation from '../../assets/case-studies/campus-rec/final-reservation.avif'
import layers from '../../assets/case-studies/campus-rec/icons/layers.svg'
import grid from '../../assets/case-studies/campus-rec/icons/grid.svg'
import turnPink from '../../assets/case-studies/campus-rec/icons/turn-pink.svg'
import turnGreen from '../../assets/case-studies/campus-rec/icons/turn-green.svg'
import userPink from '../../assets/case-studies/campus-rec/icons/user-pink.svg'
import userGreen from '../../assets/case-studies/campus-rec/icons/user-green.svg'
import speed from '../../assets/case-studies/campus-rec/icons/speed.svg'
import refresh from '../../assets/case-studies/campus-rec/icons/refresh.svg'
import merge from '../../assets/case-studies/campus-rec/icons/merge.svg'

const original = (src, alt) => ({ src, alt, w: 246, h: 534, t: [200, 434], p: [157, 340], radius: 14, fit: 'contain' })

export default {
  slug: 'campus-rec',
  title: 'UC Davis Campus Recreation',
  metaDescription:
    'UC Davis Campus Recreation case study: redesigning a campus recreation app so students can check in, find gym hours, and book classes in fewer taps.',
  name: 'UC DAVIS CAMPUS RECREATION',
  intro: 'Redesigning a campus recreation app so students can check in, find gym hours, and book classes in fewer taps.',
  banner: { src: banner, w: 941, h: 579, alt: 'Redesigned Campus Recreation home, facility hours and class screens on phones' },
  details: [
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TIMELINE', value: '5-hour design sprint' },
    { label: 'TOOLS', value: 'Figma' },
    { label: 'TEAM', value: 'Solo project' },
  ],
  // Sidebar list (CaseStudySidebar): one entry per section below, in page
  // order. Labels are the Figma section eyebrows, shortened; ids match the
  // sections' ids. Rename or reorder freely.
  sidebar: [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'research', label: 'Research' },
    { id: 'ideation', label: 'Ideation' },
    { id: 'final-product', label: 'Final Product' },
    { id: 'impact', label: 'Impact & Results' },
    { id: 'takeaways', label: 'Takeaways' },
  ],
  sections: [
    {
      id: 'overview',
      heading: 'Overview',
      blocks: [
        {
          type: 'text',
          text: 'I participated in a design challenge to **redesign the UC Davis Campus Recreation app**, delivered as an 8-slide deck explaining my final designs and process. I had a 5-hour limit and could only redesign 2-3 pages.',
        },
      ],
    },
    {
      id: 'problem',
      eyebrow: 'THE PROBLEM',
      heading: 'The simplest tasks were harder than they needed to be.',
      blocks: [
        {
          type: 'text',
          text: "Campus Recreation is the hub of student wellbeing at UC Davis—the ARC, fitness classes, outdoor adventures, sport clubs. The app is supposed to make checking in, booking, and staying connected easy, but it's** widely criticized for poor usability.**",
        },
        {
          type: 'designQuestion',
          text: 'How might we redesign the UC Davis Recreation app to reduce friction in everyday use, improve navigation clarity, and better serve the UC Davis student community?',
        },
      ],
    },
    {
      id: 'research',
      eyebrow: 'RESEARCH & DISCOVERY',
      heading: 'It didn’t feel like an app because it barely was one.',
      blocks: [
        {
          type: 'images',
          width: 780,
          stackOn: 'wrap',
          items: [
            original(originalHome, 'Original app home screen: a grid of about 20 icons'),
            original(originalLocation, 'Original ARC location view with a map and facility details'),
            original(originalList, 'Original program list view with collapsed categories'),
          ],
        },
        {
          type: 'text',
          text: "I was required to conduct a **heuristic evaluation** of the existing app using Nielsen's 10 Usability Heuristics. I downloaded the app, tested key user flows, and identified critical usability violations:",
        },
        {
          type: 'cards',
          compact: true,
          rows: [
            [
              { color: 'pink', icon: layers, title: 'Inconsistency.', body: 'The app behaves like a web wrapper, not a native app.' },
              { color: 'green', icon: grid, title: 'Cluttered home screen.', body: 'About 20 icons with unclear meaning.' },
              { color: 'pink', icon: turnPink, title: 'Too many steps.', body: 'Essential features like ARC hours and the check-in barcode took too many steps.' },
            ],
          ],
        },
        {
          type: 'text',
          text: 'I analyzed **App Store reviews** to understand real user pain points and validate findings from my usability audit.',
        },
        {
          type: 'cards',
          rows: [
            [
              {
                color: 'pink',
                icon: userPink,
                title: 'Doesn’t feel like an app.',
                body: '"It should **not take as long as it does** every single time I use that app/a different portion of it to verify myself."',
              },
              {
                color: 'green',
                icon: userGreen,
                title: 'Barcode is an obstacle.',
                body: '"Forces you to log in every single time."\n"No Face ID, **no password autofill.**"',
              },
            ],
          ],
        },
      ],
    },
    {
      id: 'ideation',
      eyebrow: 'IDEATION',
      heading: 'Setting principles before touching a single screen.',
      blocks: [
        {
          type: 'text',
          text: 'My research revealed clear patterns—I defined guiding principles before I went to designing any screens.',
        },
        {
          type: 'cards',
          compact: true,
          palette: 'principles',
          rows: [
            [
              { color: 'pink', icon: speed, title: 'Prioritize speed.', body: 'The barcode and other features must be immediately accessible.' },
              { color: 'green', icon: refresh, title: 'Follow native patterns.', body: 'Use familiar mobile conventions, like a bottom navigation or card layouts.' },
            ],
            [
              { color: 'green', icon: turnGreen, title: 'Streamline flows.', body: 'Simplify class registration to a native 3-step flow.' },
              { color: 'pink', icon: merge, title: 'Merge redundant features.', body: 'Combine hours and location into one unified page.' },
            ],
          ],
        },
      ],
    },
    {
      id: 'final-product',
      eyebrow: 'FINAL PRODUCT',
      heading: 'Three screens, rebuilt around speed.',
      blocks: [
        {
          type: 'finalCards',
          variant: 'phone',
          cards: [
            {
              title: 'HOME SCREEN',
              image: { src: finalHome, video: 'campus-rec/home-screen', w: 358, h: 727, alt: 'Redesigned home screen with the member barcode, today’s hours and upcoming classes' },
              text: '**Card-based dashboard** with a barcode up top, hours, then classes, alongide a persistent **bottom navigation.**',
            },
            {
              title: 'FACILITY HOURS & INFO',
              mediaFirst: true,
              image: { src: finalHours, w: 358, h: 727, t: [230, 473], p: [240, 493], alt: 'Facility Hours screen with ARC and Rec Pool hours and addresses on cards' },
              text: 'I **merged** hours and location into one page with a clean **card layout.**',
            },
            {
              title: 'CLASS RESERVATION',
              image: { src: finalReservation, video: 'campus-rec/class-reservation', w: 358, h: 727, alt: 'Classes screen with a three-step progress indicator and class cards' },
              text: 'Simplified the multi-page web redirect into a native **3-step flow** with a **progress indicator** and one action per screen.',
            },
          ],
        },
      ],
    },
    {
      id: 'impact',
      eyebrow: 'IMPACT & RESULTS',
      heading: 'Condensing my findings.',
      blocks: [
        {
          type: 'text',
          text: 'I brought the research, audit, design decisions, and final screens together in a presentation.',
        },
        { type: 'slideshow' },
      ],
    },
    {
      id: 'takeaways',
      eyebrow: 'BEYOND THE PROJECT',
      heading: 'Takeaways',
      blocks: [
        {
          type: 'takeaways',
          items: [
            {
              color: 'green',
              title: 'Native patterns exist for a reason.',
              text: 'Familiar cards and persistent bottom navigation made key destinations easier to find than the original grid of twenty icons.',
            },
            {
              color: 'pink',
              title: 'Friction is a design choice.',
              text: 'Getting into the gym was the main reason students opened the app. Putting the barcode on the home screen removed the search and repeated sign-in steps from check-in.',
            },
            {
              color: 'green',
              title: 'Time constraints force prioritization.',
              text: 'The five-hour limit focused the redesign on three everyday tasks: checking in, finding facility hours, and reserving a class.',
            },
          ],
        },
      ],
    },
  ],
}
