interface Post {
  title: string
  description?: string
  publishDate?: string
  heroImage?: { url: string }
  author?: { name: string }
  body?: string
  slug: string
}

interface Author {
  name: string
  email?: string
  url?: string
}

export function articleSchema(post: Post, baseUrl: string = 'https://example.com') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description || post.title,
    image: post.heroImage?.url ? { '@type': 'ImageObject', url: post.heroImage.url } : undefined,
    datePublished: post.publishDate,
    author: post.author
      ? {
          '@type': 'Person',
          name: post.author.name,
        }
      : undefined,
    publisher: {
      '@type': 'Organization',
      name: 'Blog de Desarrollo',
      logo: {
        '@type': 'ImageObject',
        url: `${baseUrl}/logo.png`,
      },
    },
    articleBody: post.body || post.description,
    url: `${baseUrl}/posts/${post.slug}`,
  }
}

export function personSchema(author: Author) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: author.name,
    ...(author.email && { email: author.email }),
    ...(author.url && { url: author.url }),
  }
}

export function organizationSchema(baseUrl: string = 'https://example.com') {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Blog de Desarrollo',
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    sameAs: [
      'https://twitter.com/yourbrand',
      'https://github.com/yourbrand',
    ],
    contact: {
      '@type': 'ContactPoint',
      telephone: '+34-xxx-xxx-xxx',
      contactType: 'Customer Support',
    },
  }
}

export function breadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function validateSchemaJson(json: object): boolean {
  try {
    JSON.stringify(json)
    return true
  } catch {
    return false
  }
}
