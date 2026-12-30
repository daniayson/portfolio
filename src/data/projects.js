// Each cover is a looping video plus a still of its first frame. The still shows until the
// video plays, so re-export both together from Figma (Cards page, "Cover animations").
import surfAi from '../assets/covers/surf-ai.avif'
import surfAiVideo from '../assets/covers/surf-ai.mp4'
import codeLab from '../assets/covers/codelab.avif'
import codeLabVideo from '../assets/covers/codelab.mp4'
import mellow from '../assets/covers/mellow.avif'
import mellowVideo from '../assets/covers/mellow.mp4'

// Order and copy follow the Home frame (ComingSoonTag fills the fourth spot).
// `accent` is the image border color.
export const projects = [
  {
    slug: 'surf-ai',
    title: 'Surf AI',
    description:
      'Design system and homepage redesign for an AI-native B2B financial intelligence platform.',
    tags: ['B2B Design', 'Design System'],
    image: surfAi,
    video: surfAiVideo,
    accent: 'var(--color-accent-orchid)',
  },
  {
    slug: 'codelab',
    title: 'CodeLab Open Source',
    description:
      'Contribution dashboard for tracking, ranking, and recognizing member work.',
    tags: ['Web Design', '0 to 1 project'],
    image: codeLab,
    video: codeLabVideo,
    accent: 'var(--color-utility-light-gray)',
  },
  {
    slug: 'mellow',
    title: 'Mellow',
    description:
      'Personal finance app targeting young adults to build better financial habits.',
    tags: ['Mobile Design', 'UX Research'],
    image: mellow,
    video: mellowVideo,
    accent: 'var(--color-accent-lavender)',
  },
]
