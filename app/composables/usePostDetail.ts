import type { GetPostBySlugResponse } from "#shared/types/post"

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
  const post = ref<Post | null>(null)
  const isLoading = ref(true)
  const error = ref<string | null>(null)
  const notFound = ref(false)

  const { clients } = useApollo()

  onMounted(async () => {
    try {
      const { data } = await clients.default.query({
        query: GET_POST_BY_SLUG,
        variables: { slug },
      })

      const items = data.blogPostCollection.items
      if (items.length === 0) {
        notFound.value = true
      } else {
        post.value = items[0]
      }
    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Error loading post'
    } finally {
      isLoading.value = false
    }
  })

  return {
    post: readonly(post),
    isLoading: readonly(isLoading),
    error: readonly(error),
    notFound: readonly(notFound),
  }
}
