// URLs set in the Figma prototype.
export const RESUME_URL =
  'https://drive.google.com/file/d/1iK5rVeLA9amnXsWeScwBMttTDtryl1Ui/view'
export const EMAIL_URL = 'mailto:daniayson007@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/danica-ayson/'

// Routes for pages that are not built yet.
export const ROUTES = {
  home: '/',
  play: '/play',
  work: '/work',
  about: '/about',
}

/** Case study page for a project slug (src/data/caseStudies). */
export const caseStudyPath = (slug) => `${ROUTES.work}/${slug}`
