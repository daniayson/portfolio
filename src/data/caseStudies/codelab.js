// CodeLab Open Source case study. Sections: Figma "CodeLab Open Source — redesign" (847:4576),
// text verbatim; **bold** marks Raleway Bold. Media sizes (w, h) are the Figma boxes at 1440.
import banner from '../../assets/case-studies/codelab/banner.avif'
import chartBefore from '../../assets/case-studies/codelab/chart-before.avif'
import chartAfter from '../../assets/case-studies/codelab/chart-after.avif'
import homeBefore from '../../assets/case-studies/codelab/home-before.avif'
import homeAfter from '../../assets/case-studies/codelab/home-after.avif'
import hifiBefore from '../../assets/case-studies/codelab/hifi-before.avif'
import hifiAfter from '../../assets/case-studies/codelab/hifi-after.avif'
import finalHome from '../../assets/case-studies/codelab/final-home.avif'
import finalLeaderboard from '../../assets/case-studies/codelab/final-leaderboard.avif'
import finalProjects from '../../assets/case-studies/codelab/final-projects.avif'
import team from '../../assets/case-studies/codelab/team.avif'
import bars from '../../assets/case-studies/codelab/icons/bars.svg'
import globe from '../../assets/case-studies/codelab/icons/globe.svg'
import database from '../../assets/case-studies/codelab/icons/database.svg'
import trophy from '../../assets/case-studies/codelab/icons/trophy.svg'

// Final product recordings (Figma video fills), poster = the still.
const video = (src, name, alt) => ({ src, video: `codelab/${name}`, alt, w: 560, h: 398 })

export default {
  slug: 'codelab',
  title: 'CodeLab Open Source',
  metaDescription:
    'CodeLab Open Source case study: designing a dashboard that makes open-source contributions visible and recognizes work that commit counts miss.',
  name: 'CODELAB OPEN SOURCE',
  intro: 'Designing a dashboard that makes open-source contributions visible\nand recognizes work that commit counts miss.',
  banner: { src: banner, w: 941, h: 579, alt: 'CodeLab contribution dashboard with project charts and a contributor leaderboard' },
  details: [
    { label: 'ROLE', value: 'UI/UX Designer' },
    { label: 'TIMELINE', value: 'Mar – May 2026' },
    { label: 'TOOLS', value: ['Figma', 'Notion'] },
    { label: 'TEAM', value: ['4 devs, 1 PM', '2 designers'] },
  ],
  // Sidebar list (CaseStudySidebar): one entry per section, in page order; ids match the sections.
  sidebar: [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'research', label: 'User Research' },
    { id: 'design-process', label: 'Design Process' },
    { id: 'iteration', label: 'Iteration' },
    { id: 'final-product', label: 'Final Product' },
    { id: 'showcase', label: 'Showcase' },
    { id: 'takeaways', label: 'Takeaways' },
  ],
  sections: [
    {
      id: 'overview',
      eyebrow: 'OVERVIEW',
      heading: 'UC Davis’s project-based designer/developer club.',
      body: 'I joined Nova OS to design an **open-source contribution dashboard** for Nextgit and Anchor.',
      blocks: [
        {
          type: 'glance',
          cards: [
            { label: 'THE CHALLENGE', text: 'Members couldn’t see their **full impact** or feel recognized.' },
            { label: 'WHAT I DID', text: 'Designed the **dashboard, leaderboard **and** profiles.**' },
            { label: 'OUTCOME', text: 'Presented a working dashboard at **CodeLab Demo Day**.' },
          ],
        },
      ],
    },
    {
      id: 'problem',
      eyebrow: 'THE PROBLEM',
      heading: 'Tracking contributions felt invisible.',
      blocks: [
        { type: 'hmw', text: 'Make contribution data feel engaging and motivating, while staying true to CodeLab’s brand?' },
      ],
    },
    {
      id: 'research',
      eyebrow: 'USER RESEARCH',
      heading: 'No existing tool combined a leaderboard and weighted scoring.',
      blocks: [
        {
          type: 'chips',
          items: [
            { icon: bars, title: 'GitHub Insights', sub: 'Raw commit counts only' },
            { icon: globe, title: 'OSSInsight', sub: 'Can’t scope to one org' },
            { icon: database, title: 'CNCF DevStats', sub: 'Heavy, needs 3 databases' },
            { icon: trophy, title: 'The gap', sub: 'No org leaderboard, weighting or prizes' },
          ],
        },
        {
          type: 'glance',
          cards: [
            { label: 'CORE NEEDS', text: 'See their **stats and rank**, feel recognized, track progress.' },
            { label: 'PAIN POINTS', text: 'Low visibility, **small contributions uncounted**, low ranks demotivate.' },
          ],
        },
      ],
    },
    {
      id: 'design-process',
      eyebrow: 'DESIGN PROCESS',
      heading: 'Iterating features to work for devs.',
      blocks: [
        {
          type: 'compare',
          gap: 40,
          blend: true, // chart backgrounds take the panel's colour
          cols: [
            { pill: 'Before', media: { src: chartBefore, w: 372, h: 200, alt: 'Original contribution bar chart with no labels or legend' } },
            {
              pill: 'After',
              media: { src: chartAfter, video: 'codelab/chart-after', w: 470, h: 200, alt: 'Redesigned contribution chart with a legend and a hover tooltip' },
            },
          ],
          note: 'A **legend and hover details** made contribution types readable for PMs and devs.',
        },
        {
          type: 'compare',
          gap: 32,
          cols: [
            { pill: 'Before', media: { src: homeBefore, w: 400, h: 285, alt: 'Original homepage project cards using the unlabeled chart' } },
            { pill: 'After', media: { src: homeAfter, w: 366, h: 285, alt: 'Reworked homepage layout built around the improved chart' } },
          ],
          note: 'The homepage was **rebuilt around the improved graph**.',
        },
        {
          type: 'compare',
          gap: 32,
          cols: [
            { pill: 'Before', media: { src: hifiBefore, w: 440, h: 132, alt: 'High-fidelity dashboard with brightly colored navigation competing with the data' } },
            { pill: 'After', media: { src: hifiAfter, w: 440, h: 211, alt: 'Simplified dashboard with neutral navigation so the charts stand out' } },
          ],
          note: 'Competing nav colors were **simplified so the data stands out**.',
        },
      ],
    },
    {
      id: 'iteration',
      eyebrow: 'FEEDBACK & ITERATION',
      heading: 'User testing showed what worked and what didn’t fit in scope.',
      blocks: [
        {
          type: 'chips',
          numbered: true,
          items: [
            { title: 'Testers liked it', sub: 'Flow, leaderboard, nav, project linking' },
            { title: 'Medals were unclear', sub: 'Badge system cut for scope' },
            { title: 'Flat colors', sub: 'Gradients swapped for white borders' },
          ],
        },
      ],
    },
    {
      id: 'final-product',
      eyebrow: 'FINAL PRODUCT',
      heading: 'A dashboard built around one CodeLab hub.',
      blocks: [
        {
          type: 'feature',
          media: video(finalHome, 'home-search', 'CodeLab dashboard home page with quick stats, project summaries and a leaderboard preview'),
          pill: { text: 'Home & search', color: 'pink' },
          text: 'Quick stats, project summaries and a leaderboard preview **at a glance**, plus a **search popup**.',
        },
        {
          type: 'feature',
          mediaFirst: false,
          media: video(finalLeaderboard, 'leaderboard-profile', 'Leaderboard page with MVPs and a ranked table of contributors'),
          pill: { text: 'Leaderboard & profile', color: 'green' },
          text: 'A **ranked table with medals and weighted scores**, and profiles with rank, PR stats and an activity grid.',
        },
        {
          type: 'feature',
          media: video(finalProjects, 'projects-view', 'Grid of CodeLab open-source projects with filters'),
          pill: { text: 'Projects view', color: 'pink' },
          text: 'A **filterable grid** of every CodeLab open-source project.',
        },
      ],
    },
    {
      id: 'showcase',
      eyebrow: 'SHOWCASE',
      heading: 'Presenting at CodeLab Demo Day.',
      blocks: [
        {
          type: 'panel',
          radius: 16,
          media: { src: team, w: 700, h: 478, alt: 'The Nova OS team presenting the dashboard at CodeLab Demo Day' },
          caption: 'Thank you to my amazing team! 🫶',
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
            { title: 'Constraints make you deliberate.', text: 'Weighted contributions showed what commit counts couldn’t.' },
            { title: 'Developers change your designs.', text: 'A legend and hover details made the chart work for devs and PMs.' },
            { title: 'Scope is a constraint, too.', text: 'Unclear medals were cut; clearer borders and color made it in.' },
          ],
        },
      ],
    },
  ],
}
