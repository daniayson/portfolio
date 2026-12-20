import surfAi from '../assets/figma/project-surfai.png'
import codeLab from '../assets/figma/project-codelab.png'
import mellow from '../assets/figma/project-mellow.png'
import ucDavis from '../assets/figma/project-ucdavis.png'

// Order and copy follow the Home frame. `accent` is the image border color.
export const projects = [
  {
    slug: 'surf-ai',
    title: 'Surf AI',
    description:
      'Design system and homepage redesign for an AI-native B2B financial intelligence platform.',
    tags: ['B2B Design', 'Design System'],
    image: surfAi,
    accent: 'var(--color-accent-orchid)',
  },
  {
    slug: 'codelab',
    title: 'CodeLab Open Source',
    description:
      'Contribution dashboard for tracking, ranking, and recognizing member work.',
    tags: ['Web Design', '0 to 1 project'],
    image: codeLab,
    accent: 'var(--color-utility-light-gray)',
  },
  {
    slug: 'mellow',
    title: 'Mellow',
    description:
      'Personal finance app targeting young adults to build better financial habits.',
    tags: ['Mobile Design', 'UX Research'],
    image: mellow,
    accent: 'var(--color-accent-lavender)',
  },
  {
    slug: 'campus-rec',
    title: 'UC Davis Campus Recreation',
    description:
      'Mobile app redesign focused on improving navigation and usability for students.',
    tags: ['Mobile Design', 'Design Challenge'],
    image: ucDavis,
    accent: 'var(--color-accent-sky)',
  },
]
