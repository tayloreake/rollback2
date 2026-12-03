/** @type {import('next-sitemap').IConfig} */
const { execSync } = require('child_process')
const PAGE_FILES = { '/': 'pages/index.js' }
function lastmodFor(path) {
  try {
    // Dynamic template pages have no file of their own: use the last commit touching the data/template.
    let f = PAGE_FILES[path] || `pages${path}.jsx`
    if (path === '/movers' || path.startsWith('/movers/')) f = 'lib/seoPages components/Services/SeoLandingPage.jsx pages/movers'
    else if (path.startsWith('/gallery/')) f = 'pages/gallery pages/gallery.jsx'
    else if (path.startsWith('/services/') && !require('fs').existsSync(`pages${path}.jsx`)) f = 'lib/seoPages components/Services/SeoLandingPage.jsx'
    else if (path.startsWith('/resources')) f = 'lib/resources.js pages/resources'
    const d = execSync(`git log -1 --format=%cI -- ${f}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim()
    return d || undefined
  } catch (e) { return undefined }
}

module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://taylorea.com",
  // robots.txt is maintained by hand in public/robots.txt. Letting next-sitemap
  // generate it overwrote that file on every build (re-adding Host: and
  // Disallow: /_next/).
  generateRobotsTxt: false,

  // Exclude certain paths
  exclude: [
    '/admin/**',
    '/api/**',
    '/_next/**',
    '/404',
    '/500',
    '/ThankYou',
    '/thank-you',
    '/services/moves',
    '/test',
    '/hero-demo',
    '/enhanced-home',
    '/enhanced-home-backup',
    '/index-old-backup',
    '/Quotes',
    '/ServicesPage',
    '/services/legacy-service',
    '/services/corporate-staff-relocation-simple',
  ],

  // Additional paths to include
  // NOTE: service pages (office, intl, long, etc.) exist as files in
  // pages/services/ and are auto-discovered — do NOT re-list them here
  // (that duplicates every service URL in the sitemap). Only list routes
  // next-sitemap cannot discover (none currently).
  additionalPaths: async (config) => {
    return []
  },

  // Transform function for dynamic content
  transform: async (config, path) => {
    // Custom priority and changefreq based on path
    let priority = 0.7
    let changefreq = 'weekly'

    if (path === '/') {
      priority = 1.0
      changefreq = 'daily'
    } else if (path.startsWith('/services/')) {
      priority = 0.9
      changefreq = 'monthly'
    } else if (path.startsWith('/blog/')) {
      priority = 0.8
      changefreq = 'weekly'
    } else if (path === '/about' || path === '/contact') {
      priority = 0.8
      changefreq = 'monthly'
    }

    // lastmod = last git commit touching the page file (real change date, not build time).
    // Previously omitted: stamping every URL with "now" on each build
    // makes Google recrawl everything pointlessly. next-sitemap omits
    // lastmod when autoLastmod is false (set below); server-sitemap.xml
    // carries real _updatedAt per blog post.
    return {
      loc: path,
      changefreq,
      priority,
      lastmod: lastmodFor(path),
    }
  },
  autoLastmod: false,

  // Robots.txt configuration
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/_next/']
      },
      {
        userAgent: 'Googlebot',
        allow: '/',
        disallow: ['/admin/']
      }
    ],
    additionalSitemaps: [
      `${process.env.NEXT_PUBLIC_SITE_URL || "https://taylorea.com"}/server-sitemap.xml`,
      `${process.env.NEXT_PUBLIC_SITE_URL || "https://taylorea.com"}/image-sitemap.xml`
    ]
  }
}
