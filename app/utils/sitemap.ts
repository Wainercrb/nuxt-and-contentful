interface SitemapEntry {
  url: string
  lastmod?: string
  changefreq?: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'
  priority?: number
}

export function generateSitemapXml(entries: SitemapEntry[]): string {
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (entry) => `  <url>
    <loc>${escapeXml(entry.url)}</loc>
${entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>\n` : ''}${entry.changefreq ? `    <changefreq>${entry.changefreq}</changefreq>\n` : ''}${entry.priority !== undefined ? `    <priority>${entry.priority}</priority>\n` : ''}  </url>`,
  )
  .join('\n')}
</urlset>`

  return xml
}

export function escapeXml(unsafe: string): string {
  return unsafe
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function buildSitemapEntries(posts: any[]): Promise<SitemapEntry[]> {
  const baseUrl = 'https://example.com'

  const entries: SitemapEntry[] = [
    {
      url: baseUrl,
      changefreq: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/posts`,
      changefreq: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/tools/tree-folder`,
      changefreq: 'monthly',
      priority: 0.7,
    },
    ...posts.map((post) => ({
      url: `${baseUrl}/posts/${post.slug}`,
      lastmod: post.publishDate ? new Date(post.publishDate).toISOString().split('T')[0] : undefined,
      changefreq: 'monthly' as const,
      priority: 0.8,
    })),
  ]

  return entries
}

export async function generateSitemap(posts: any[]): Promise<string> {
  const entries = await buildSitemapEntries(posts)
  return generateSitemapXml(entries)
}
