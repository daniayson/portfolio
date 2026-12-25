/*
 * "bereal enjoyer" carousel on About (Figma "BeReal carousel" 969:6822).
 * Each BeReal has two views of the same moment: `first` shows until it is
 * clicked, then `second`. Update the streak, or add a BeReal, here.
 */
import a1 from '../assets/bereals/bereal-1-a.avif'
import b1 from '../assets/bereals/bereal-1-b.avif'
import a2 from '../assets/bereals/bereal-2-a.avif'
import b2 from '../assets/bereals/bereal-2-b.avif'
import a3 from '../assets/bereals/bereal-3-a.avif'
import b3 from '../assets/bereals/bereal-3-b.avif'
import a4 from '../assets/bereals/bereal-4-a.avif'
import b4 from '../assets/bereals/bereal-4-b.avif'
import a5 from '../assets/bereals/bereal-5-a.avif'
import b5 from '../assets/bereals/bereal-5-b.avif'
import a6 from '../assets/bereals/bereal-6-a.avif'
import b6 from '../assets/bereals/bereal-6-b.avif'
import a7 from '../assets/bereals/bereal-7-a.avif'
import b7 from '../assets/bereals/bereal-7-b.avif'
import a8 from '../assets/bereals/bereal-8-a.avif'
import b8 from '../assets/bereals/bereal-8-b.avif'
import a9 from '../assets/bereals/bereal-9-a.avif'
import b9 from '../assets/bereals/bereal-9-b.avif'

export const bereals = {
  title: 'bereal enjoyer',
  subtitle: 'streak of 338 & going...',
  items: [
    { id: 1, first: a1, second: b1, alt: 'a selfie with a friend' },
    { id: 2, first: a2, second: b2, alt: 'sheet music on a piano' },
    { id: 3, first: a3, second: b3, alt: 'shopping for clothes' },
    { id: 4, first: a4, second: b4, alt: 'misty hills on a hike with friends' },
    { id: 5, first: a5, second: b5, alt: 'an evening out with a friend' },
    { id: 6, first: a6, second: b6, alt: 'working on laptops with friends' },
    { id: 7, first: a7, second: b7, alt: 'cooking dinner with a friend' },
    { id: 8, first: a8, second: b8, alt: 'a meal around the table' },
    { id: 9, first: a9, second: b9, alt: 'a day out in a garden with friends' },
  ],
}
