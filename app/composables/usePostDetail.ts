import type { Post } from '#shared/types/post'

const GET_POST_BY_SLUG = gql`
  query GetPostBySlug($slug: String!) {
    blogPostCollection(where: { slug: $slug }, limit: 1) {
      items {
        sys { id }
        title
        slug
        publishDate
        description
        heroImage { url }
        body
        tags
        author {
          name
          email
          title
          company
          facebook
          image {
            url
            title
            description
            contentType
            fileName
            height
            width
            size
          }
        }
      }
    }
  }
`

export function usePostDetail(slug: string) {
  const { result, loading, error } = useQuery(GET_POST_BY_SLUG, { slug })

  const post = computed(() => result.value?.blogPostCollection?.items?.[0] ?? null)
  const notFound = computed(() => !loading.value && !result.value?.blogPostCollection?.items?.length)

  return { post: readonly(post), isLoading: loading, error, notFound: readonly(notFound) }
}
