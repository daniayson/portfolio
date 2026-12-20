// Mellow case study (Figma 421:8100). Text is verbatim from Figma (typos included); **bold** marks Raleway Bold.
// Image sizes: w/h at 1440, t = Tablet frame box, p = Phone frame box (when the ratio differs).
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
import userPink from '../../assets/case-studies/mellow/icons/user-pink.svg'
import userGreen from '../../assets/case-studies/mellow/icons/user-green.svg'
import alert from '../../assets/case-studies/mellow/icons/alert.svg'
import calendar from '../../assets/case-studies/mellow/icons/calendar.svg'
import grid from '../../assets/case-studies/mellow/icons/grid.svg'
import heart from '../../assets/case-studies/mellow/icons/heart.svg'
import smile from '../../assets/case-studies/mellow/icons/smile.svg'
import bulb from '../../assets/case-studies/mellow/icons/bulb.svg'

const phoneShot = (src, caption, alt) => ({ src, caption, alt, w: 245, h: 503, t: [142, 292], p: [157, 323], radius: 14 })
// Final product recordings (Figma video fills), poster = the still.
const finalPhone = (src, name, alt) => ({ src, video: `mellow/${name}`, alt, w: 358, h: 727 })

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
  // Sidebar list (CaseStudySidebar): one entry per section below, in page
  // order. Labels are the Figma section eyebrows, shortened; ids match the
  // sections' ids. Rename or reorder freely.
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
      heading: 'Overview',
      blocks: [
        {
          type: 'text',
          text: 'As part of Design Interactive’s Spring Cohort, I worked with a team of designers to build an** approachable budgeting app** for young adults figuring out finances on their own.',
        },
      ],
    },
    {
      id: 'problem',
      eyebrow: 'THE PROBLEM',
      heading: 'Budgeting apps feel overwhelming, not helpful.',
      blocks: [
        {
          type: 'text',
          text: 'Young adults said they avoided managing their finances because existing tools felt **overwhelming and judgmental rather than reassuring.**',
        },
        {
          type: 'designQuestion',
          text: 'How might we help young adults transform financial anxiety into confident financial decisions through engaging goal-setting and budgeting tools?',
        },
      ],
    },
    {
      id: 'research',
      eyebrow: 'RESEARCH & DISCOVERY',
      heading: 'Nobody had a finance app they actually liked.',
      blocks: [
        {
          type: 'text',
          text: 'We looked at YNAB, Monarch, Rocket Money, Chase, and Google spreadsheets—each fell short somewhere.',
        },
        {
          type: 'list',
          items: [
            '**YNAB** is well-structured but has a steep learning curve and locks most features behind a subscription',
            '**Monarch** offers a strong all-in-one dashboard, but has no free tier and inconsistent account syncing',
            '**Rocket Money** automates tracking well, but hides its cancellation flow and takes a cut of negotiated savings',
            '**Google Spreadsheet **are flexible and free, but require manual entry with no automation',
          ],
        },
        {
          type: 'text',
          text: 'Additionally, we recieved** 50 surveys+ responses **and ran** 12 interviews** with college students and recent grads on how they manage money day to day.',
        },
        {
          type: 'cards',
          rows: [
            [
              { color: 'pink', icon: userPink, title: 'Student #1', body: '"It\'s self monitored, no reminders, you have to stay on top of it yourself."' },
              { color: 'green', icon: userGreen, title: 'Student #2', body: '"I wish it felt more personalized instead of just showing generic charts."' },
            ],
          ],
        },
        {
          type: 'image',
          src: affinityMap,
          w: 1040,
          h: 756,
          t: [640, 465],
          p: [334, 243],
          border: true,
          caption: 'Affinity map of survey and interview findings',
          alt: 'Affinity map of sticky notes grouping survey and interview findings into themes',
        },
        { type: 'text', text: 'After synthesizing interviews and surveys, we grouped findings into four themes:' },
        {
          type: 'cards',
          rows: [
            [
              { color: 'pink', icon: alert, title: 'Overwhelming and high barrier of entry.', body: 'Finance felt too complex to start, and most people didn’t know where to begin.' },
              { color: 'green', icon: calendar, title: 'General habits and patterns.', body: 'People began tracking after a first job or moving out, and their spending was mostly reactive.' },
            ],
            [
              { color: 'green', icon: grid, title: 'Gaps in existing tools.', body: 'No app handled reimbursements well, and manual systems got abandoned.' },
              { color: 'pink', icon: heart, title: 'Emotional relationship with money.', body: 'Manual entry felt tedious, and overspending caused guilt.' },
            ],
          ],
        },
        {
          type: 'text',
          text: 'There was a **clear gap** in the market. We aimed to design a **automated, visually-driven** budgeting tool built for irregular income, shared expenses, and financial onboarding at a free or low price point.',
        },
      ],
    },
    {
      id: 'design-process',
      eyebrow: 'DESIGN PROCESS',
      heading: 'Turning stress-inducing numbers into something approachable.',
      blocks: [
        {
          type: 'text',
          text: "Based on our research, I began designing the **History page**, which would track a user's financial activity.\n**Notable features & adjustments made:**",
        },
        {
          type: 'split',
          mediaFirst: true,
          gap: 20,
          media: [
            phoneShot(filterBefore, 'Filter · Before', 'Original filter sheet with every option selected by default'),
            phoneShot(filterAfter, 'Filter · After', 'Revised filter sheet matching the profile page layout'),
          ],
          content: [
            {
              type: 'list',
              ordered: true,
              start: 1,
              items: [
                "Adjusted the **filter** to better align with the profile page's layout. During usability testing it was also noted that the interaction felt backwards—users had to initially deselect everything.",
              ],
            },
          ],
        },
        {
          type: 'split',
          mediaFirst: false,
          gap: 20,
          media: [
            phoneShot(detailBefore, 'Detail · Before', 'Original transaction detail screen'),
            phoneShot(detailAfter, 'Detail · After', 'Revised transaction detail screen showing its effect on the budget'),
          ],
          content: [
            {
              type: 'list',
              ordered: true,
              start: 2,
              items: [
                'The detail screen displays how the **transaction affects the overall budget**, which better aligned with our HMW statement.',
              ],
            },
          ],
        },
        {
          type: 'split',
          mediaFirst: true,
          gap: 30,
          mediaWidth: 520,
          media: [
            {
              src: branding,
              w: 520,
              h: 497,
              t: [305, 292],
              p: [334, 320],
              border: true,
              alt: 'Mellow brand sheet: flower logo, soft color palette and typography',
            },
          ],
          content: [
            { type: 'text', text: 'Our branding centered around making finances seem more **approachable**.' },
            {
              type: 'list',
              indent: 'wide',
              items: [
                'The **flower logo** ties back to how budgeting "blooms" over time.',
                'We used **softer colors** to reduce intimidation.',
                {
                  text: '**Color** also carried meaning:',
                  items: ['Green = Budget Covered', 'Yellow = On Track', 'Orange = Over budget/Alert'],
                },
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'usability-testing',
      eyebrow: 'USABILITY TESTING',
      heading: 'Testing what actually reduces financial anxiety.',
      blocks: [
        {
          type: 'text',
          text: 'I ran two rounds with college-aged participants, one at mid fidelity and one at high fidelity. Navigation was intuitive, the detail-screen budget bar useful, and the language supportive. Category colors overwhelmed users, and they wanted advice when over budget. I reduced clutter and brought guidance forward.',
        },
        {
          type: 'cards',
          rows: [
            [
              { color: 'pink', icon: smile, compact: true, title: 'What worked', body: 'Navigation, the budget bar, and friendly language.' },
              { color: 'green', icon: bulb, compact: true, title: 'What needed improvement', body: 'Overwhelming category colors, and a need for over-budget guidance.' },
            ],
            [
              { color: 'green', icon: userGreen, title: 'Student #1', body: '“Felt very informing and not overwhelming."' },
              { color: 'pink', icon: userPink, title: 'Student #2', body: '"Looks more organized than my bank app."' },
            ],
          ],
        },
        {
          type: 'image',
          src: reducingClutter,
          w: 1040,
          h: 600,
          t: [640, 369],
          p: [334, 193],
          radius: 14,
          caption: 'Reducing visual clutter',
          alt: 'Before and after History screens: fewer category colors and an over-budget tip',
        },
      ],
    },
    {
      id: 'final-product',
      eyebrow: 'FINAL PRODUCT',
      heading: 'A budget that nudges instead of punishes.',
      blocks: [
        {
          type: 'finalCards',
          variant: 'phone',
          cards: [
            {
              title: 'HOME PAGE & SEARCH',
              image: finalPhone(final1, 'home-search', 'Screen recording of the Mellow home page and search'),
              text: 'Separate tabs for transactions and deposits, with filters for category, bank account, or date.',
            },
            {
              title: 'DETAIL SCREEN',
              mediaFirst: true,
              image: finalPhone(final2, 'detail-screen', 'Screen recording of the Mellow detail screen'),
              text: 'Edit a transaction’s category and see its budget impact and recommendations update.',
            },
            {
              title: 'OVER-BUDGET STATE',
              image: finalPhone(final3, 'over-budget', 'Screen recording of the Mellow over-budget state'),
              text: 'Supportive wording offers a nudge instead of making users feel punished.',
            },
          ],
        },
      ],
    },
    {
      id: 'showcase',
      eyebrow: 'SHOWCASE',
      heading: 'Presenting Mellow',
      blocks: [
        {
          type: 'text',
          text: 'We presented Mellow at Design Interactive’s end-of-quarter showcase. The designs were well received, and judges were interested in the app’s future potential.',
        },
        {
          type: 'image',
          src: showcase,
          w: 740,
          h: 555,
          t: [640, 480],
          p: [334, 251],
          groupWidth: 740,
          caption: 'Design Interactive’s end-of-quarter showcase',
          alt: 'The Mellow team presenting at the Design Interactive showcase',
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
              title: 'Tone is a design decision.',
              text: 'The over-budget state needed to guide users without making them feel judged. I revised the wording to offer a next step instead of framing overspending as a failure.',
            },
            {
              color: 'pink',
              title: 'Color communicates before words do.',
              text: 'Green meant the budget was covered, yellow meant on track, and orange signaled an alert. Testing also showed that too many category colors made the history harder to scan.',
            },
            {
              color: 'green',
              title: 'Small structural decisions have a big impact.',
              text: 'Separating deposits from transactions and simplifying the filter made the History page easier to navigate without changing what it tracked.',
            },
          ],
        },
      ],
    },
  ],
}
