import { computed } from 'vue'

export interface PageSeoInput {
  title: string
  description?: string
  image?: string
  author?: { name: string; url?: string }
  publishDate?: string
  articleBody?: string
  type?: 'article' | 'page'
  canonicalUrl?: string
  noindex?: boolean
}

export function usePageSeo(input: PageSeoInput) {
  const {
    title,
    description = '',
    image = '',
    author,
    publishDate,
    articleBody = '',
    type = 'page',
    canonicalUrl = '',
    noindex = false,
  } = input

  const siteUrl = 'https://nuxt-contentful.example.com'
  const siteName = 'Blog de Desarrollo'

  const schema = computed(() => {
    if (type === 'article' && publishDate) {
      return {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description: description || title,
        image: image ? { '@type': 'ImageObject', url: image } : undefined,
        datePublished: publishDate,
        author: author
          ? {
              '@type': 'Person',
              name: author.name,
              url: author.url,
            }
          : undefined,
        publisher: {
          '@type': 'Organization',
          name: siteName,
        },
        articleBody: articleBody || description,
      }
    }

    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: siteName,
      url: siteUrl,
      logo: `${siteUrl}/logo.png`,
    }
  })

  useHead({
    title,
    meta: [
      {
        name: 'description',
        content: description || title,
      },
      {
        name: 'og:title',
        property: 'og:title',
        content: title,
      },
      {
        name: 'og:description',
        property: 'og:description',
        content: description || title,
      },
      {
        name: 'og:image',
        property: 'og:image',
        content: image,
      },
      {
        name: 'og:type',
        property: 'og:type',
        content: type === 'article' ? 'article' : 'website',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
      {
        name: 'twitter:title',
        content: title,
      },
      {
        name: 'twitter:description',
        content: description || title,
      },
      {
        name: 'twitter:image',
        content: image,
      },
      ...(noindex
        ? [{ name: 'robots', content: 'noindex, nofollow' }]
        : []),
      ...(publishDate
        ? [
            {
              name: 'article:published_time',
              property: 'article:published_time',
              content: publishDate,
            },
          ]
        : []),
      ...(author
        ? [
            {
              name: 'article:author',
              property: 'article:author',
              content: author.name,
            },
          ]
        : []),
    ],
    link: [
      ...(canonicalUrl
        ? [{ rel: 'canonical', href: canonicalUrl }]
        : []),
    ],
    script: [
      {
        type: 'application/ld+json',
        children: JSON.stringify(schema.value),
      },
    ],
  })

  return {
    schema,
    canonical: canonicalUrl,
    pageTitle: title,
    pageDescription: description,
  }
}
