export interface Post {
  sys: {
    id: string
  }
  title: string
  slug: string
  publishedDate?: string
  coverImage?: {
    url: string
  }
}