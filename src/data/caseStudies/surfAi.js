// Surf AI case study. Sections: Figma "Surf AI — redesign" (846:4513), text verbatim;
// **bold** marks Raleway Bold. Media sizes (w, h) are the Figma boxes at 1440.
import banner from '../../assets/case-studies/surf-ai/banner.avif'
import homepageAudit from '../../assets/case-studies/surf-ai/homepage-audit.avif'
import v1Palette from '../../assets/case-studies/surf-ai/v1-palette.avif'
import v1Hero from '../../assets/case-studies/surf-ai/v1-hero.avif'
import v2Palette from '../../assets/case-studies/surf-ai/v2-palette.avif'
import v2Hero from '../../assets/case-studies/surf-ai/v2-hero.avif'
import v3Palette from '../../assets/case-studies/surf-ai/v3-palette.avif'
import v3Hero from '../../assets/case-studies/surf-ai/v3-hero.avif'
import v3Components from '../../assets/case-studies/surf-ai/v3-components.avif'
import homepageDemo from '../../assets/case-studies/surf-ai/homepage-demo.avif'
import designSystem from '../../assets/case-studies/surf-ai/design-system-4096.avif'
import designSystemLarge from '../../assets/case-studies/surf-ai/design-system-6144.avif'
import team from '../../assets/case-studies/surf-ai/team.avif'
import targetIcon from '../../assets/case-studies/icons/target.svg'
import editIcon from '../../assets/case-studies/icons/edit.svg'
import shieldIcon from '../../assets/case-studies/icons/shield.svg'
import eyeIcon from '../../assets/case-studies/icons/eye.svg'

const hero = (n, src) => ({ src, w: 284, h: 185, alt: `Version ${n} homepage hero typography` })
const palette = (n, src, h) => ({ src, w: 284, h, alt: `Version ${n} color palette and type pairing` })

export default {
  slug: 'surf-ai',
  title: 'Surf AI',
  metaDescription:
    'Surf AI case study: designing a brand system for a financial intelligence platform to earn institutional trust.',
  name: 'SURF AI',
  intro: 'Designing a brand system for a financial intelligence platform to earn institutional trust.',
  banner: { src: banner, w: 941, h: 579, alt: 'Redesigned Surf AI homepage hero on a dark background' },
  details: [
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TIMELINE', value: 'Oct – Dec 2026' },
    { label: 'TOOLS', value: ['Figma', 'Jira'] },
    { label: 'TEAM', value: ['4 devs, 1 PM', '4 designers'] },
  ],
  // Sidebar list (CaseStudySidebar): one entry per section, in page order; ids match the sections.
  sidebar: [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'iteration', label: 'Iteration' },
    { id: 'final-product', label: 'Final Product' },
    { id: 'impact', label: 'Impact & Results' },
    { id: 'takeaways', label: 'Takeaways' },
  ],
  sections: [
    {
      id: 'overview',
      eyebrow: 'OVERVIEW',
      heading: 'An AI-native financial intelligence platform for crypto institutions.',
      body: [
        'Surf AI is a financial intelligence platform built for crypto and digital asset institutions. Through CodeLab, our team spent a quarter redesigning its homepage and building an internal SEO dashboard.',
        '**I worked on the branding and the homepage design system**--this included the logo, typography, colors, buttons, cards and navigation, etc.',
      ],
      blocks: [
        {
          type: 'glance',
          cards: [
            { label: 'THE CHALLENGE', text: 'Tone, CTAs and visuals didn’t match an **enterprise-ready product**.' },
            { label: 'WHAT I DID', text: 'Built the brand + design system over **3 rounds** of feedback with Surf’s marketing lead.' },
            { label: 'OUTCOME', text: 'Surf adopted V3 as its **official homepage branding**.' },
          ],
        },
      ],
    },
    {
      id: 'problem',
      eyebrow: 'THE PROBLEM',
      heading: 'Surf’s product was enterprise-ready, but its homepage wasn’t.',
      body: [
        'We realized that if you’re an institution deciding who to trust with high-stakes financial data, the homepage matters a lot. Surf’s tone kept changing throughout the entire homepage--ranging from institutional to casual--and four different CTAs competed for your attention.',
        'We started by auditing the whole page and mapping out everything that felt off:',
      ],
      blocks: [
        {
          type: 'chips',
          items: [
            { icon: targetIcon, title: 'No clear main action', sub: '4 competing CTAs' },
            { icon: editIcon, title: 'No type or color rules', sub: 'Inconsistent across the page' },
            { icon: shieldIcon, title: 'Buried trust signals', sub: 'Security info hard to find' },
            { icon: eyeIcon, title: 'Accessibility gaps', sub: 'Low-contrast text' },
          ],
        },
        {
          type: 'panel',
          media: { src: homepageAudit, w: 944, h: 384, alt: 'Annotated audit of the original Surf homepage next to competitor homepages' },
          caption: 'Homepage audit and competitive references',
        },
        { type: 'hmw', text: 'Create a cohesive brand that feels trustworthy to institutional buyers, without losing Surf’s identity?' },
      ],
    },
    {
      id: 'iteration',
      eyebrow: 'FEEDBACK & ITERATION',
      heading: 'Three rounds to find the right balance.',
      body: [
        'I went through three versions with feedback from Yuta, Surf’s marketing lead. For V1, I used softer pinks, teals and purples based on Surf’s LinkedIn banner. Yuta felt it was too playful for institutional buyers, and it had drifted away from Surf’s signature hot pink.',
        'So, for V2, I went back to the blacks, pinks, and grays, but it came out a bit flat. V3 used the best of both: **hot pink only for actions**, V1’s **pastels as small accents**, and an italic serif for the words that matter.',
      ],
      blocks: [
        {
          type: 'versions',
          items: [
            { tag: 'V1', title: 'Using the wave motif', hero: hero(1, v1Hero), palette: palette(1, v1Palette, 242), verdict: 'Too soft & playful' },
            { tag: 'V2', title: 'Back to the original', hero: hero(2, v2Hero), palette: palette(2, v2Palette, 200), verdict: 'Flat & generic' },
            { tag: 'V3', title: 'The best of both!', hero: hero(3, v3Hero), palette: palette(3, v3Palette, 287), verdict: 'Shipped ✓', final: true },
          ],
        },
        {
          type: 'panel',
          media: { src: v3Components, w: 944, h: 686, alt: 'Version 3 components in context on the Surf homepage' },
          caption: 'V3 · Hot pink only for actions, pastels as accents, & Newsreader Italic for emphasis',
        },
      ],
    },
    {
      id: 'final-product',
      eyebrow: 'FINAL PRODUCT',
      heading: 'A front door that feels as trustworthy as the product.',
      body: [
        'The new homepage says one thing first, then gives you two clear next steps instead of four. Product, proof and security follow, in an order built around institutional buyers. Cards, testimonials and case studies all share the same components, so the page finally feels like one thing.',
      ],
      blocks: [
        {
          type: 'stats',
          items: [
            { big: '1', small: 'clear headline message' },
            { big: '4 → 2', small: 'intentional CTAs' },
            { big: '1 system', small: 'shared cards, testimonials, & case studies' },
          ],
        },
        {
          type: 'panel',
          pill: { text: 'Redesigned homepage', color: 'green' },
          media: {
            src: homepageDemo,
            video: 'surf-ai/homepage-demo',
            w: 944,
            h: 531,
            alt: 'The redesigned Surf AI homepage with one headline and two calls to action',
          },
        },
        {
          type: 'panel',
          pill: { text: 'Final design system', color: 'pink' },
          explore: true, // drag and zoom around it (ExploreCanvas)
          // w, h: its size at zoom 1. The files are 2x and 3x that, so it stays sharp zoomed in.
          media: {
            src: designSystem,
            srcSet: `${designSystem} 4096w, ${designSystemLarge} 6144w`,
            w: 2048,
            h: 1887,
            alt: 'Final Surf AI components: buttons, cards, testimonials, carousel, navigation and their states',
          },
        },
      ],
    },
    {
      id: 'impact',
      eyebrow: 'IMPACT & RESULTS',
      heading: 'A brand system Surf can build on.',
      body: [
        'After three rounds of feedback, we handed off the final system and Surf made it official.',
      ],
      blocks: [
        {
          type: 'impact',
          label: 'ADOPTED',
          statement: 'V3 became Surf’s official homepage branding.',
          note: 'The redesigned homepage is currently in development!',
          photo: { src: team, w: 540, h: 293, alt: 'The CodeLab team that worked with Surf AI, posing together' },
          caption: 'Thank you to my amazing team!',
        },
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
            { title: 'Feedback isn’t a step back.', text: 'Every round of Yuta’s notes got us closer to something that felt like Surf. V3 wouldn’t exist without the two versions before it.' },
            { title: 'Less color, more meaning.', text: 'When everything is hot pink, nothing stands out. It works a lot harder now that it only has one job--actions and emphasis!' },
            { title: 'Building trust.', text: 'Trust came from the small details (such as clear actions, security info you can actually find, and components that match).' },
          ],
        },
      ],
    },
  ],
}
