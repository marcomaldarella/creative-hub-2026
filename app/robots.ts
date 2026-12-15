import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      /* Sanity Studio (+ il vecchio path, che oggi è un 308 su /admin).
         '/studio$' va ancorato: '/studio' secco bloccherebbe anche
         /studios e tutte le pagine degli studi di registrazione */
      disallow: ['/admin', '/studio$'],
    },
    sitemap: 'https://thecreativehub-bologna.com/sitemap.xml',
  }
}
