export function usePosts(limit = 10) {
  const GET_POSTS = gql`
    query GetPosts($limit: Int!) {
      blogPostCollection(limit: $limit) {
        items {
          sys {
            id
          }
          title
          slug
          publishedDate
          coverImage {
            url
          }
        }
      }
    }
  `

  return useAsyncQuery(GET_POSTS, { limit })
}
