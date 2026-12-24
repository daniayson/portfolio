// UC Davis Campus Recreation case study. Sections: Figma "UC Davis Campus Recreation — redesign"
// (847:6638), text verbatim; **bold** marks Raleway Bold. Media sizes (w, h) are the Figma boxes at 1440.
import banner from '../../assets/case-studies/campus-rec/banner.avif'
import originalHome from '../../assets/case-studies/campus-rec/original-home.avif'
import originalLocation from '../../assets/case-studies/campus-rec/original-location.avif'
import originalList from '../../assets/case-studies/campus-rec/original-list.avif'
import finalHome from '../../assets/case-studies/campus-rec/final-home.avif'
import finalHours from '../../assets/case-studies/campus-rec/final-hours.avif'
import finalReservation from '../../assets/case-studies/campus-rec/final-reservation.avif'
import fastForwardIcon from '../../assets/case-studies/icons/fast-forward.svg'
import refreshIcon from '../../assets/case-studies/icons/refresh.svg'
import redoIcon from '../../assets/case-studies/icons/redo.svg'
import unionIcon from '../../assets/case-studies/icons/union.svg'

const original = (src, alt) => ({ media: { src, w: 220, h: 478, alt } })
const finalPhone = (src, video, alt) => ({ src, video, w: 280, h: 569, alt })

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
  // Sidebar list (CaseStudySidebar): one entry per section, in page order; ids match the sections.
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
      eyebrow: 'OVERVIEW',
      heading: 'A 5-hour challenge to redesign the UC Davis Campus Rec app.',
      body: [
        'The challenge was to redesign the UC Davis Campus Recreation app in 5 hours. I could only redesign 2–3 pages, so I had to really think about which ones. I put my process and final designs together in an **8-slide deck**.',
      ],
      blocks: [
        {
          type: 'glance',
          cards: [
            { label: 'THE CHALLENGE', text: 'Checking in and booking took **far too many steps**.' },
            { label: 'WHAT I DID', text: 'Heuristic audit, review analysis, principles, and **3 redesigned screens**.' },
            { label: 'TIME LIMIT', text: '5 hours as the **sole designer.**' },
          ],
        },
      ],
    },
    {
      id: 'problem',
      eyebrow: 'THE PROBLEM',
      heading: 'The simplest tasks were harder than they needed to be.',
      body: [
        'Campus Rec is a big part of student life at UC Davis: the ARC, fitness classes, outdoor adventures, sport clubs. The app is supposed to make all of that easier. Instead, basics like pulling up your check-in barcode or finding the ARC’s hours took too many steps.',
      ],
      blocks: [
        {
          type: 'phones',
          items: [
            original(originalHome, 'Original Campus Rec home screen with a grid of about twenty icons'),
            original(originalLocation, 'Original location view'),
            original(originalList, 'Original list view'),
          ],
        },
        {
          type: 'hmw',
          text: 'Reduce friction in everyday use, improve navigation clarity, and better serve the UC Davis community?',
        },
      ],
    },
    {
      id: 'research',
      eyebrow: 'RESEARCH & DISCOVERY',
      heading: 'It didn’t feel like an app because it barely was one.',
      body: [
        'I downloaded the app, went through the key flows and checked them against **Nielsen’s 10 usability heuristics**. It felt like a website dressed up as an app, with ~20 icons on the home screen and no clear meaning behind them.',
        'Then I read through the App Store reviews to see if it was just me. It wasn’t.',
      ],
      blocks: [
        {
          type: 'chips',
          numbered: true,
          items: [
            { title: 'Inconsistency', sub: 'Behaves like a web wrapper' },
            { title: 'Cluttered home', sub: '~20 icons with unclear meaning' },
            { title: 'Too many steps', sub: 'Hours & barcode buried' },
          ],
        },
        {
          type: 'quotes',
          items: [
            {
              quote: 'It should not take as long as it does every single time I use that app.',
              by: 'App Store Review · Doesn’t feel like an app',
            },
            {
              quote: 'Forces you to log in every single time. No Face ID, no password autofill.',
              by: 'App Store Review · Barcode is an obstacle',
            },
          ],
        },
      ],
    },
    {
      id: 'ideation',
      eyebrow: 'IDEATION',
      heading: 'Setting principles before touching a single screen.',
      body: [
        'The same problems kept coming up, so I gave myself four rules before designing any screens. With only 5 hours, I wanted every screen working toward the same thing.',
      ],
      blocks: [
        {
          type: 'chips',
          items: [
            { icon: fastForwardIcon, title: 'Prioritize speed', sub: 'Barcode always within reach' },
            { icon: refreshIcon, title: 'Native patterns', sub: 'Bottom nav, card layouts' },
            { icon: redoIcon, title: 'Streamline flows', sub: '3-step class registration' },
            { icon: unionIcon, title: 'Merge features', sub: 'Hours + location in one page' },
          ],
        },
      ],
    },
    {
      id: 'final-product',
      eyebrow: 'FINAL PRODUCT',
      heading: 'Three screens, rebuilt around speed.',
      body: [
        'I focused on **three everyday tasks:** checking in, finding gym hours and booking a class. The barcode is now right at the top of the home screen, and booking is a short in-app flow instead of a trip through multiple web pages.',
      ],
      blocks: [
        {
          type: 'phones',
          items: [
            {
              media: finalPhone(finalHome, 'campus-rec/home-screen', 'Redesigned home screen with the member barcode, today’s hours and upcoming classes'),
              pill: { text: 'Home', color: 'pink' },
              text: '**Barcode up top**, hours, then classes, with a bottom nav.',
            },
            {
              media: finalPhone(finalHours, undefined, 'Facility Hours screen with ARC and Rec Pool hours and addresses on cards'),
              pill: { text: 'Hours & info', color: 'green' },
              text: 'Hours and location **merged** into one card layout.',
            },
            {
              media: finalPhone(finalReservation, 'campus-rec/class-reservation', 'Classes screen with a three-step progress indicator and class cards'),
              pill: { text: 'Class reservation', color: 'pink' },
              text: 'A native **3-step flow** with a progress indicator.',
            },
          ],
        },
      ],
    },
    {
      id: 'impact',
      eyebrow: 'IMPACT & RESULTS',
      heading: 'Condensing my findings.',
      body: [
        'The last step was fitting it all into one deck: the research, the audit, my design decisions and the final screens.',
      ],
      blocks: [{ type: 'panel', slideshow: true }],
    },
    {
      id: 'takeaways',
      eyebrow: 'BEYOND THE PROJECT',
      heading: 'Takeaways',
      blocks: [
        {
          type: 'takeaways',
          items: [
            { title: 'Native patterns exist for a reason.', text: 'Most people already know how cards and a bottom nav work. A grid of twenty icons makes them stop and figure it out.' },
            { title: 'Friction is a design choice.', text: 'Every extra step is something a designer can take out. Putting the barcode on the home screen removed the searching and the repeat sign-ins.' },
            { title: 'Time forces prioritization.', text: 'Five hours isn’t a lot, so I had to pick which screens I’d redesign carefully. I’d rather do three everyday tasks well than a little bit of everything.' },
          ],
        },
      ],
    },
  ],
}
