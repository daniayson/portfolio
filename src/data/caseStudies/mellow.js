// Mellow case study. Sections: Figma "Mellow — redesign" (847:5634), text verbatim;
// **bold** marks Raleway Bold. Media sizes (w, h) are the Figma boxes at 1440.
import banner from '../../assets/case-studies/mellow/banner.avif'
import affinityMap from '../../assets/case-studies/mellow/affinity-map.avif'
import filterBefore from '../../assets/case-studies/mellow/filter-before.avif'
import filterAfter from '../../assets/case-studies/mellow/filter-after.avif'
import detailBefore from '../../assets/case-studies/mellow/detail-before.avif'
import detailAfter from '../../assets/case-studies/mellow/detail-after.avif'
import branding from '../../assets/case-studies/mellow/branding.avif'
import reducingClutter from '../../assets/case-studies/mellow/reducing-clutter.avif'
import final1 from '../../assets/case-studies/mellow/final-1.avif'
import final2 from '../../assets/case-studies/mellow/final-2.avif'
import final3 from '../../assets/case-studies/mellow/final-3.avif'
import showcase from '../../assets/case-studies/mellow/showcase.avif'
import warningTriangleIcon from '../../assets/case-studies/icons/warning-triangle.svg'
import calendarIcon from '../../assets/case-studies/icons/calendar.svg'
import gridIcon from '../../assets/case-studies/icons/grid.svg'
import heartIcon from '../../assets/case-studies/icons/heart.svg'

const pairPhone = (src, alt) => ({ src, w: 200, h: 411, alt })
const finalPhone = (src, name, alt) => ({ src, video: `mellow/${name}`, alt, w: 280, h: 569 })

export default {
  slug: 'mellow',
  title: 'Mellow',
  metaDescription:
    'Mellow case study: designing a budgeting app that helps young adults make sense of their spending without feeling judged.',
  name: 'MELLOW',
  intro: 'Designing a budgeting app that helps young adults make sense of their spending without feeling judged.',
  banner: { src: banner, w: 941, h: 579, alt: 'Mellow History screen with a filter sheet and shopping budget cards' },
  details: [
    { label: 'ROLE', value: 'Product Designer' },
    { label: 'TIMELINE', value: 'Apr – May 2026' },
    { label: 'TOOLS', value: ['Figma', 'Notion'] },
    { label: 'TEAM', value: ['1 design lead', '4 designers'] },
  ],
  // Sidebar list (CaseStudySidebar): one entry per section, in page order; ids match the sections.
  sidebar: [
    { id: 'overview', label: 'Overview' },
    { id: 'problem', label: 'Problem' },
    { id: 'research', label: 'Research' },
    { id: 'design-process', label: 'Design Process' },
    { id: 'usability-testing', label: 'Usability Testing' },
    { id: 'final-product', label: 'Final Product' },
    { id: 'showcase', label: 'Showcase' },
    { id: 'takeaways', label: 'Takeaways' },
  ],
  sections: [
    {
      id: 'overview',
      eyebrow: 'OVERVIEW',
      heading: 'An approachable budgeting app for young adults.',
      body: [
        'Mellow is for young adults figuring out their finances on their own. I worked on it with a team of designers in **Design Interactive’s Spring Cohort**, and our goal was a budgeting app that didn’t feel intimidating to open.',
      ],
      blocks: [
        {
          type: 'glance',
          cards: [
            { label: 'THE CHALLENGE', text: 'Budgeting tools felt **overwhelming and judgmental**, not reassuring.' },
            { label: 'WHAT I DID', text: 'Designed the **History page** and shaped the brand and design system.' },
            { label: 'OUTCOME', text: 'Presented at the **end-of-quarter showcase**.' },
          ],
        },
      ],
    },
    {
      id: 'problem',
      eyebrow: 'THE PROBLEM',
      heading: 'Budgeting apps feel overwhelming, not helpful.',
      body: [
        'Young adults told us they avoided managing their money, and the apps meant to help were part of the reason. They felt overwhelming and a little judgmental, which is the last thing you want when you’re already stressed about money.',
      ],
      blocks: [
        {
          type: 'hmw',
          text: 'Help young adults turn financial anxiety into confident decisions through engaging goal-setting and budgeting?',
        },
      ],
    },
    {
      id: 'research',
      eyebrow: 'RESEARCH & DISCOVERY',
      heading: 'Nobody had a finance app they actually liked.',
      body: [
        'We looked at YNAB, Monarch, Rocket Money, Chase and good old Google Sheets, and each one fell short somewhere. YNAB has a steep learning curve, Monarch has no free tier, and a spreadsheet only works if you keep typing everything in yourself.',
        'We also received **50+ survey responses and ran 12 interviews** with college students and recent grads. People usually started tracking after a first job or moving out, their manual systems got abandoned, and overspending came with a lot of guilt.',
      ],
      blocks: [
        {
          type: 'stats',
          items: [
            { big: '50+', small: 'survey responses' },
            { big: '12', small: 'interviews with students & grads' },
            { big: '5', small: 'tools compared, incl. YNAB & Monarch' },
          ],
        },
        {
          type: 'quotes',
          items: [
            { quote: 'It’s self monitored, no reminders, you have to stay on top of it yourself.', by: 'Student #1' },
            { quote: 'I wish it felt more personalized instead of just showing generic charts.', by: 'Student #2' },
          ],
        },
        {
          type: 'panel',
          media: { src: affinityMap, w: 944, h: 686, alt: 'Affinity map of sticky notes grouping survey and interview findings into themes' },
          caption: 'Affinity map of survey and interview findings',
        },
        {
          type: 'chips',
          items: [
            { icon: warningTriangleIcon, title: 'Overwhelming to start', sub: 'High barrier of entry' },
            { icon: calendarIcon, title: 'Reactive habits', sub: 'Tracking starts after a first job' },
            { icon: gridIcon, title: 'Gaps in tools', sub: 'No good reimbursements' },
            { icon: heartIcon, title: 'Emotional', sub: 'Manual entry is tedious; guilt' },
          ],
        },
      ],
    },
    {
      id: 'design-process',
      eyebrow: 'DESIGN PROCESS',
      heading: 'Turning stress-inducing numbers into something approachable.',
      body: [
        'I designed the **History page**, where you keep track of your financial activity. There were two parts that changed the most--the filter and detail screen.',
      ],
      blocks: [
        {
          type: 'pairs',
          items: [
            {
              before: pairPhone(filterBefore, 'Original filter sheet with every category selected'),
              after: pairPhone(filterAfter, 'Redesigned filter sheet laid out like the profile page'),
              note: '**Filter** now matches the profile layout, no more deselecting everything first.',
            },
            {
              before: pairPhone(detailBefore, 'Original transaction detail screen'),
              after: pairPhone(detailAfter, 'Redesigned detail screen showing the transaction’s effect on the budget'),
              note: '**Detail** screen shows how a transaction affects the budget.',
            },
          ],
        },
        {
          type: 'feature',
          media: { src: branding, w: 460, h: 440, alt: 'Mellow brand sheet: flower logo, soft color palette and typography' },
          pill: { text: 'Branding', color: 'pink' },
          text: 'A **flower logo** for budgets that “bloom” over time, and **softer colors** to reduce intimidation.',
          swatches: [
            { color: 'leaf', label: 'Green = Budget covered' },
            { color: 'sunshine', label: 'Yellow = On track' },
            { color: 'amber', label: 'Orange = Over budget' },
          ],
        },
      ],
    },
    {
      id: 'usability-testing',
      eyebrow: 'USABILITY TESTING',
      heading: 'Testing what actually reduces financial anxiety.',
      body: [
        'I ran two rounds with college-aged participants, one during mid-fis and one during hi-fis. People found their way around easily and liked the budget bar, but the category colors were a lot to look at. They also wanted advice when they went over budget, so I made sure to integrate their feedback.',
      ],
      blocks: [
        {
          type: 'glance',
          cards: [
            { label: 'WHAT WORKED', text: 'Navigation, the **budget bar**, and friendly language.' },
            { label: 'WHAT NEEDED WORK', text: '**Overwhelming category colors** and over-budget guidance.' },
          ],
        },
        {
          type: 'panel',
          pill: { text: 'Reducing visual clutter', color: 'green' },
          // Figma: 1320 x 822 image, FIT in a 944 x 545 box, so drawn at 875 x 545.
          media: { src: reducingClutter, w: 875, h: 545, alt: 'Before and after History screens: calmer cards, a weekly summary, outlined tabs and a consistent nav bar' },
        },
        {
          type: 'quotes',
          items: [
            { quote: 'Felt very informing and not overwhelming.', by: 'Student #1' },
            { quote: 'Looks more organized than my bank app.', by: 'Student #2' },
          ],
        },
      ],
    },
    {
      id: 'final-product',
      eyebrow: 'FINAL PRODUCT',
      heading: 'A budget that nudges instead of punishes.',
      body: [
        'Going over budget happens, so, when it does, Mellow gives you a nudge instead of making you feel punished. You can also filter your history by category, bank account or date, and if something’s in the wrong category, change it and watch the budget update.',
      ],
      blocks: [
        {
          type: 'phones',
          items: [
            {
              media: finalPhone(final1, 'home-search', 'History screen with transaction and deposit tabs and filters'),
              pill: { text: 'History & search', color: 'pink' },
              text: 'Separate tabs for transactions and deposits, with filters.',
            },
            {
              media: finalPhone(final2, 'detail-screen', 'Transaction detail screen updating the budget as the category changes'),
              pill: { text: 'Detail screen', color: 'green' },
              text: 'Edit a category and see the budget impact update.',
            },
            {
              media: finalPhone(final3, 'over-budget', 'Over-budget state with a supportive message'),
              pill: { text: 'Over-budget state', color: 'pink' },
              text: 'Supportive wording nudges instead of punishing.',
            },
          ],
        },
      ],
    },
    {
      id: 'showcase',
      eyebrow: 'SHOWCASE',
      heading: 'Presenting Mellow.',
      body: [
        'We presented Mellow at Design Interactive’s end-of-quarter showcase. It was well received, and the judges were interested in where the app could go next!',
      ],
      blocks: [
        {
          type: 'panel',
          radius: 16,
          media: { src: showcase, w: 700, h: 525, alt: 'The Mellow team presenting at the Design Interactive showcase' },
          caption: 'Design Interactive’s end-of-quarter showcase!',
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
            { title: 'Tone is a design decision.', text: 'The same over-budget alert can feel like help or like a lecture. Ours offers a next step.' },
            { title: 'Color speaks before words.', text: 'Green, yellow and orange tell you how you’re doing before you read a word. Testing also showed that too many colors cancel that out.' },
            { title: 'Small structure, big impact.', text: 'Splitting deposits from transactions sounds minor, but it made History a lot easier to get around.' },
          ],
        },
      ],
    },
  ],
}
