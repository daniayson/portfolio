/*
 * "some of my favorite..." carousel on About (Figma "Favorites" 905:6322).
 * Edit titles, artists and covers here; add an item or a whole category and
 * the carousel picks it up. `tilt` is each card's resting angle in degrees.
 */
import dark from '../assets/favorites/dark.avif'
import youCanSeeEverything from '../assets/favorites/you-can-see-everything.avif'
import bugonia from '../assets/favorites/bugonia.avif'
import severance from '../assets/favorites/severance.avif'
import betterCallSaul from '../assets/favorites/better-call-saul.avif'
import jojolion from '../assets/favorites/jojolion.avif'
import gachiakuta from '../assets/favorites/gachiakuta.avif'
import hunterXHunter from '../assets/favorites/hunter-x-hunter.avif'
import ichiTheWitch from '../assets/favorites/ichi-the-witch.avif'
import jujutsuKaisen from '../assets/favorites/jujutsu-kaisen.avif'
import toraMoyo from '../assets/favorites/tora-moyo.avif'
import clockwork from '../assets/favorites/clockwork.avif'
import verano from '../assets/favorites/verano.avif'
import intergalacticJanet from '../assets/favorites/intergalactic-janet.avif'

export const favorites = {
  title: 'some of my favorite...',
  categories: [
    {
      id: 'tv',
      name: 'tv shows & movies!',
      color: 'var(--color-pink-petal)',
      cover: { width: 180, height: 260, kind: 'poster' },
      items: [
        { title: 'Dark', src: dark, tilt: 2 },
        { title: 'You Can See Everything', src: youCanSeeEverything, tilt: -1.5 },
        { title: 'Bugonia', src: bugonia, tilt: 1.2 },
        { title: 'Severance', src: severance, tilt: -2 },
        { title: 'Better Call Saul', src: betterCallSaul, tilt: 1.6 },
      ],
    },
    {
      id: 'manga',
      name: 'manga!',
      color: 'var(--color-green-moss)',
      cover: { width: 180, height: 280, kind: 'cover' },
      items: [
        { title: 'JoJolion', src: jojolion, tilt: -1.6 },
        { title: 'Gachiakuta', src: gachiakuta, tilt: 1.8 },
        { title: 'Hunter x Hunter', src: hunterXHunter, tilt: -1.2 },
        { title: 'Ichi the Witch', src: ichiTheWitch, tilt: 2 },
        { title: 'Jujutsu Kaisen', src: jujutsuKaisen, tilt: -1.8 },
      ],
    },
    {
      id: 'music',
      name: 'music!',
      color: 'var(--color-gold-amber)',
      cover: { width: 230, height: 230, kind: 'cover art' },
      items: [
        { title: 'Tora Moyo', artist: 'Mei Semones', src: toraMoyo, tilt: 1.5 },
        { title: 'Clockwork', artist: 'Laufey', src: clockwork, tilt: -1.8 },
        { title: 'Verano!', artist: 'Ivana June', src: verano, tilt: 2 },
        { title: 'Intergalactic Janet', artist: 'Ley Soul', src: intergalacticJanet, tilt: -1.6 },
      ],
    },
  ],
}
