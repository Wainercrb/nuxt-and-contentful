export interface AuthorImage {
  url: string
  title?: string
  description?: string
  contentType?: string
  fileName?: string
  height?: number
  width?: number
  size?: number
}

export interface Author {
  name?: string
  email?: string
  title?: string
  company?: string
  facebook?: string
  image?: AuthorImage
}

export interface Post {
  sys: {
    id: string
  }
  title: string
  slug: string
  publishDate?: string
  description?: string
  heroImage?: {
    url: string
  }
  body?: string
  tags?: string[]
  author?: Author
}

export interface PaginationInfo {
  total: number
  skip: number
  limit: number
  remaining: number
}

export interface GetPostsResponse {
  blogPostCollection: {
    total: number
    limit: number
    skip: number
    items: Post[]
  }
}

export interface GetPostBySlugResponse {
  blogPostCollection: {
    items: Post[]
  }
}
