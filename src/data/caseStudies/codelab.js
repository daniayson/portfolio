// CodeLab Open Source case study (Figma 421:7924). Text is verbatim from Figma; **bold** marks Raleway Bold.
// Image sizes: w/h at 1440, t = Tablet frame box, p = Phone frame box (when the ratio differs).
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
import star from '../../assets/case-studies/codelab/icons/star.svg'
import alert from '../../assets/case-studies/codelab/icons/alert.svg'
import emojiSad from '../../assets/case-studies/codelab/icons/emoji-sad.svg'
import emojiHappy from '../../assets/case-studies/codelab/icons/emoji-happy.svg'
import smile from '../../assets/case-studies/codelab/icons/smile.svg'
import cut from '../../assets/case-studies/codelab/icons/cut.svg'
import palette from '../../assets/case-studies/codelab/icons/palette.svg'

// Final product recordings (Figma video fills), poster = the still.
const video = (src, name, alt) => ({ src, video: `codelab/${name}`, alt, w: 573, h: 407 })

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
  // Sidebar list (CaseStudySidebar): one entry per section below, in page
  // order. Labels are the Figma section eyebrows, shortened; ids match the
  // sections' ids. Rename or reorder freely.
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
      heading: 'Overview',
      blocks: [
        {
          type: 'text',
          text: 'CodeLab is UC Davis’s **project-based designer/developer club.** I joined Nova OS to design an** open-source contribution dashboard** for Nextgit and Anchor, where members could track contributions, see project activity, and compete on a live leaderboard.',
        },
      ],
    },
    {
      id: 'problem',
      eyebrow: 'THE PROBLEM',
      heading: 'Tracking contributions felt invisible.',
      blocks: [
        {
          type: 'text',
          text: 'Members couldn’t see their **full impact** across projects or **feel recognized** for the quality of their contributions.',
        },
        {
          type: 'designQuestion',
          text: 'How might we design a dashboard that makes contribution data feel engaging and motivating, while staying true to CodeLab’s existing brand?',
        },
      ],
    },
    {
      id: 'research',
      eyebrow: 'USER RESEARCH',
      heading: 'No existing tool combined a leaderboard and weighted scoring.',
      blocks: [
        { type: 'text', text: 'I **researched existing tools** to understand where the gaps were:' },
        {
          type: 'cards',
          rows: [
            [
              { color: 'pink', icon: bars, title: 'GitHub Insights', body: 'Familiar to users, but only shows raw commit counts, with no weighting, leaderboard, or gamification.' },
              { color: 'green', icon: globe, title: 'OSSInsight', body: 'Strong visualizations, but it covers all of public GitHub and can’t be scoped to one org or embedded.' },
            ],
            [
              { color: 'green', icon: database, title: 'CNCF DevStats', body: 'Thorough but very information-heavy, requiring Grafana, PostgreSQL, and InfluxDB.' },
              { color: 'pink', icon: trophy, title: 'Key Takeaway', body: 'None offered an org-scoped leaderboard, weighted scoring, and a prize mechanic.' },
            ],
          ],
        },
        {
          type: 'text',
          text: 'Members wanted to see their rank and stats, feel recognized, and track progress. A low rank without context could demotivate them, especially if small contributions seemed not to count.',
        },
        {
          type: 'text',
          text: 'To understand what CodeLab members actually needed, I looked at the platform from the **perspective of a student** actively building on Nextgit or Anchor.',
        },
        {
          type: 'cards',
          rows: [
            [
              { color: 'pink', icon: star, title: 'Core needs', body: 'See their stats and rank, feel recognized, and track progress.' },
              { color: 'green', icon: alert, title: 'Pain points', body: 'Low visibility, small contributions feeling uncounted, and demotivation from low ranks.' },
            ],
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
          type: 'text',
          text: 'The original contribution chart lacked context. Hover details and a legend made contribution types distinguishable and activity useful to PMs and developers. We reworked the homepage around the improved graph.',
        },
        {
          type: 'wideCards',
          cards: [
            {
              color: 'pink',
              icon: emojiSad,
              title: 'Before',
              imageFirst: true,
              image: { src: chartBefore, w: 329, h: 177, t: [230, 125], p: [282, 153], alt: 'Original contribution bar chart with no labels or legend' },
              list: [
                '**Unclear data**—the graph only showed bars with no context for what each one represented',
                'No way to **differentiate** between contribution types at a glance',
              ],
            },
            {
              color: 'green',
              icon: emojiHappy,
              title: 'After',
              image: { src: chartAfter, video: 'codelab/chart-after', w: 416, h: 177, t: [230, 98], p: [282, 120], alt: 'Redesigned contribution chart with a legend and a hover tooltip' },
              list: [
                '**Hoverable** interaction',
                '**Legend** for important activity',
                'Activity shows something that would be **usable** for PMs and devs',
              ],
            },
            {
              color: 'pink',
              icon: emojiSad,
              title: 'Before',
              imageFirst: true,
              image: { src: homeBefore, w: 365, h: 260, t: [230, 164], p: [282, 200], border: true, alt: 'Original homepage project cards using the unlabeled chart' },
              list: ['Unclear graph issue carried over into the** homepage cards**, since they used the same graph'],
            },
            {
              color: 'green',
              icon: emojiHappy,
              title: 'After',
              image: { src: homeAfter, w: 334, h: 260, t: [230, 179], p: [282, 219], border: true, alt: 'Reworked homepage layout built around the improved chart' },
              list: ['Reworked the full homepage layout around the** improved graph**'],
            },
          ],
        },
        {
          type: 'text',
          text: 'In high fidelity, competing navigation** colors made the data hard to scan**. We simplified the visual treatment so the data could stand out.',
        },
        {
          type: 'images',
          align: 'center',
          items: [
            {
              src: hifiBefore,
              w: 510,
              h: 153,
              t: [310, 93],
              p: [334, 100],
              radius: 14,
              position: '50% 100%',
              caption: 'Before · Competing colors',
              alt: 'High-fidelity dashboard with brightly colored navigation competing with the data',
            },
            {
              src: hifiAfter,
              w: 510,
              h: 244,
              t: [310, 148],
              p: [334, 160],
              radius: 14,
              fit: 'contain',
              caption: 'After · Simplified dashboard',
              alt: 'Simplified dashboard with neutral navigation so the charts stand out',
            },
          ],
        },
      ],
    },
    {
      id: 'iteration',
      eyebrow: 'FEEDBACK & ITERATION',
      heading: 'User testing showed what worked and what didn’t fit in scope.',
      blocks: [
        {
          type: 'cards',
          compact: true,
          palette: 'deep',
          rows: [
            [
              { color: 'pink', icon: smile, title: 'What testers liked.', body: 'The flow, the leaderboard, navigation, and project linking.' },
              { color: 'green', icon: cut, title: 'Medals were unclear.', body: 'Users didn’t understand how medals were earned, so the badge system was cut for scope.' },
              { color: 'pink', icon: palette, title: 'Flat colors.', body: 'Flat colors replaced gradients in favor of white borders.' },
            ],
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
          type: 'finalCards',
          variant: 'video',
          cards: [
            {
              title: 'HOME PAGE & SEARCH',
              mediaFirst: true,
              image: video(finalHome, 'home-search', 'CodeLab dashboard home page with quick stats, project summaries and a leaderboard preview'),
              text: 'Quick stats, project summaries, and a leaderboard preview **all at a glance**—with **hoverable bar graphs** that break down activity by type and a **search popup** for quickly finding a specific person or project.',
            },
            {
              title: 'LEADERBOARD & PROFILE',
              image: video(finalLeaderboard, 'leaderboard-profile', 'Leaderboard page with MVPs and a ranked table of contributors'),
              text: 'MVPs section, a **full ranked table with medals and weighted scores**, and pagination to keep it scannable. Individual profile pages showing rank, PR stats, a GitHub-style activity grid, and medals earned through contributions.',
            },
            {
              title: 'PROJECTS VIEW',
              mediaFirst: true,
              image: video(finalProjects, 'projects-view', 'Grid of CodeLab open-source projects with filters'),
              text: 'A **filterable grid** of all CodeLab open-source projects with individual project pages featuring a sidebar navigation.',
            },
          ],
        },
      ],
    },
    {
      id: 'showcase',
      eyebrow: 'SHOWCASE',
      heading: 'Presenting at CodeLab Demo Day',
      blocks: [
        {
          type: 'text',
          text: 'Demo Day was the most rewarding part of the project, and it was fun seeing what other teams were working on!',
        },
        {
          type: 'image',
          src: team,
          w: 740,
          h: 505,
          t: [640, 435],
          p: [334, 227],
          groupWidth: 740,
          radius: 14,
          fit: 'contain',
          captionAlign: 'left',
          caption: 'Thank you Beckett, Shaarav, Luis, Aseel, Maya, and Chloe for being an amazing team to work with! 🫶',
          alt: 'The Nova OS team presenting the dashboard at CodeLab Demo Day',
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
              title: 'Design constraints make you more deliberate.',
              text: 'Raw commit counts couldn’t tell the whole story. Focusing on weighted contributions and one CodeLab hub made it clearer what the dashboard needed to show.',
            },
            {
              color: 'pink',
              title: 'Developer collaboration changes your designs.',
              text: 'The activity chart needed to work for developers and PMs. Adding a legend and hover details made it possible to tell contribution types apart.',
            },
            {
              color: 'green',
              title: 'Scope is a design constraint, too.',
              text: 'Testing showed that the medals were unclear. A full badge system was outside scope, while clearer borders and simpler color use were changes we could make.',
            },
          ],
        },
      ],
    },
  ],
}
