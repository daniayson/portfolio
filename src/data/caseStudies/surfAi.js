// Surf AI case study (Figma 421:7748). Text is verbatim from Figma; **bold** marks Raleway Bold.
// Image sizes (w, h) are the Figma boxes at 1440.
import banner from '../../assets/case-studies/surf-ai/banner.avif'
import homepageAudit from '../../assets/case-studies/surf-ai/homepage-audit.avif'
import v1Palette from '../../assets/case-studies/surf-ai/v1-palette.avif'
import v1Hero from '../../assets/case-studies/surf-ai/v1-hero.avif'
import v1Components from '../../assets/case-studies/surf-ai/v1-components.avif'
import v2Palette from '../../assets/case-studies/surf-ai/v2-palette.avif'
import v2Hero from '../../assets/case-studies/surf-ai/v2-hero.avif'
import v2Components from '../../assets/case-studies/surf-ai/v2-components.avif'
import v3Palette from '../../assets/case-studies/surf-ai/v3-palette.avif'
import v3Hero from '../../assets/case-studies/surf-ai/v3-hero.avif'
import v3Components from '../../assets/case-studies/surf-ai/v3-components.avif'
import homepageDemo from '../../assets/case-studies/surf-ai/homepage-demo.avif'
import designSystem from '../../assets/case-studies/surf-ai/design-system.avif'
import team from '../../assets/case-studies/surf-ai/team.avif'
import target from '../../assets/case-studies/surf-ai/icons/target.svg'
import type from '../../assets/case-studies/surf-ai/icons/type.svg'
import shield from '../../assets/case-studies/surf-ai/icons/shield.svg'
import access from '../../assets/case-studies/surf-ai/icons/access.svg'

const version = (n, palette, paletteW, paletteH, paletteT, paletteP, hero) => ({
  type: 'images',
  items: [
    { src: palette, w: paletteW, h: paletteH, t: paletteT, p: paletteP, border: true, captionGap: 11.58, caption: `V${n} · Palette and type`, alt: `Version ${n} color palette and type pairing` },
    { src: hero, w: 535, h: 349, t: [310, 218], p: [334, 228], captionGap: 12.85, caption: `V${n} · Hero type`, alt: `Version ${n} homepage hero typography` },
  ],
})
const components = (n, src) => ({
  type: 'image',
  src,
  w: 1040,
  h: 756,
  t: [640, 466],
  p: [334, 243],
  fit: 'contain',
  caption: `V${n} · Components`,
  alt: `Version ${n} buttons, cards, testimonials and navigation components`,
})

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
  // Sidebar list (CaseStudySidebar): one entry per section below, in page
  // order. Labels are the Figma section eyebrows, shortened; ids match the
  // sections' ids. Rename or reorder freely.
  sidebar: [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'research', label: 'Research' },
    { id: 'iteration', label: 'Iteration' },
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
          text: 'Surf AI is an AI-native financial intelligence platform for crypto and digital asset institutions. Through CodeLab, our team partnered with Surf for a quarter to redesign its homepage and build an internal SEO dashboard. I worked on branding and the design system for the homepage.',
        },
      ],
    },
    {
      id: 'problem',
      eyebrow: 'THE PROBLEM',
      heading: 'Surf’s product was enterprise-ready, but its homepage wasn’t.',
      blocks: [
        {
          type: 'text',
          text: 'The tone swung between institutional and casual, four calls to action competed, and the visual system lacked rules. For buyers deciding whether to trust Surf with high-stakes financial data, that inconsistency weakened credibility.',
        },
        {
          type: 'designQuestion',
          text: 'How might we create a cohesive brand and design system that makes Surf feel trustworthy to institutional buyers, without losing the identity they already had?',
        },
      ],
    },
    {
      id: 'research',
      eyebrow: 'RESEARCH & DISCOVERY',
      heading: 'The inconsistencies added up fast.',
      blocks: [
        { type: 'text', text: 'We started with a **homepage audit** to map out everything that felt off:' },
        {
          type: 'cards',
          rows: [
            [
              { color: 'pink', icon: target, title: 'No clear main action.', body: 'Four competing CTAs.' },
              { color: 'green', icon: type, title: 'Typography and color with no rules.', body: 'Inconsistent typography and color across the page.' },
            ],
            [
              { color: 'green', icon: shield, title: 'Trust signals were buried.', body: 'Security information was hard to find.' },
              { color: 'pink', icon: access, title: 'Accessibility issues.', body: 'Low-contrast text.' },
            ],
          ],
        },
        {
          type: 'image',
          src: homepageAudit,
          w: 1040,
          h: 423,
          t: [640, 280],
          p: [334, 142],
          caption: 'Homepage audit and competitive references',
          alt: 'Annotated audit of the original Surf homepage next to competitor homepages',
        },
      ],
    },
    {
      id: 'iteration',
      eyebrow: 'FEEDBACK & ITERATION',
      heading: 'Finding the right balance.',
      blocks: [
        {
          type: 'text',
          text: 'I built a system for the logo, typography, color, buttons, cards, testimonials, case studies, navigation, and footer. I iterated three times with feedback from Yuta, Surf’s marketing lead.',
        },
        {
          type: 'subheading',
          title: 'Version 1 · Pulling from the wave',
          text: 'I used Funnel Sans and Inter paired with a softer pink, teal and purple on navy. Yuta felt the gradients were too soft/playful for institutional buyers, and moved away from Surf’s signature hot pink.',
        },
        version(1, v1Palette, 482, 411, [310, 285], [334, 298], v1Hero),
        components(1, v1Components),
        {
          type: 'subheading',
          title: 'Version 2 · Back to the original',
          text: 'I instead used Inter, near-black surfaces, the hot pink, and a neutral gray scale. Dark cards let content stand out, but Yuta found the results a bit flat and generic. It lost some of the personality the first version had.',
        },
        version(2, v2Palette, 482, 340, [310, 219], [334, 236], v2Hero),
        components(2, v2Components),
        {
          type: 'subheading',
          title: 'Version 3 · The best of both!',
          text: 'I decided to use hot pink was just for CTAs and emphasis. The pastels from version one returned as occasional secondary accents, and Newsreader SemiBold Italic gave key words an editorial accent, with Inter handling the rest.',
        },
        version(3, v3Palette, 407, 411, [310, 337], [334, 353], v3Hero),
        components(3, v3Components),
      ],
    },
    {
      id: 'final-product',
      eyebrow: 'FINAL PRODUCT',
      heading: 'A front door that feels as trustworthy as the product.',
      blocks: [
        {
          type: 'text',
          text: 'The new homepage leads with one message and **two focused CTAs** instead of four. Product, proof, and security follow in an order **built around institutional buyers.** Cards, testimonials, and case studies all use the** same components.**',
        },
        {
          type: 'image',
          src: homepageDemo,
          video: 'surf-ai/homepage-demo', // Figma video fill 537:1598
          w: 1040,
          h: 585,
          t: [640, 360],
          p: [334, 188],
          caption: 'Redesigned homepage',
          alt: 'The redesigned Surf AI homepage with one headline and two calls to action',
        },
        {
          type: 'image',
          src: designSystem,
          w: 1040,
          h: 959,
          t: [640, 590],
          p: [334, 308],
          fit: 'contain',
          caption: 'Finalized design system components',
          alt: 'Final Surf AI design system: colors, type, buttons, cards and testimonials',
        },
      ],
    },
    {
      id: 'impact',
      eyebrow: 'IMPACT & RESULTS',
      heading: 'A brand system Surf can build on.',
      blocks: [
        {
          type: 'text',
          text: 'Surf adopted V3 as its** official homepage branding** following handoff. The redesigned homepage is **still in development **at the time of the case study.',
        },
        {
          type: 'image',
          src: team,
          w: 740,
          h: 401,
          groupWidth: 740,
          t: [640, 341],
          p: [334, 181],
          position: '50% 100%',
          caption: 'Thank you to my amazing team!',
          alt: 'The CodeLab team that worked with Surf AI, posing together',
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
            {
              color: 'green',
              title: 'Feedback isn’t a step back.',
              text: 'Yuta’s feedback pushed the system back toward Surf’s identity. The third version kept the  hot pink and brought back the softer accents where they added character.',
            },
            {
              color: 'pink',
              title: 'Less color, more meaning.',
              text: 'Saving hot pink for calls to action and emphasis gave it a clear job. Secondary colors could support the design without competing for attention.',
            },
            {
              color: 'green',
              title: 'Designing for trust.',
              text: 'Trust depended on more than the palette. Clear actions, visible security signals, and consistent components helped the homepage speak to institutional buyers.',
            },
          ],
        },
      ],
    },
  ],
}
