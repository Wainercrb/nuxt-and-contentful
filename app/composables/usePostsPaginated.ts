interface PaginationVariables {
  limit: number
  offset: number
}

interface UsePostsPaginatedReturn {
  posts: Readonly<Ref<Post[]>>
  isLoading: Readonly<Ref<boolean>>
  error: Readonly<Ref<unknown>>
  hasMore: Readonly<Ref<boolean>>
  loadMore: () => Promise<void>
  initialize: () => Promise<void>
}

const POSTS_PER_PAGE = 10

const GET_POSTS = gql`
  query GetPostsWithPagination($limit: Int!, $offset: Int!) {
    blogPostCollection(limit: $limit, skip: $offset, order: publishDate_DESC) {
      total
      items {
        sys { id }
        title
        slug
        publishDate
        description
        heroImage { url }
      }
    }
  }
`

export function usePostsPaginated(): UsePostsPaginatedReturn {
  const posts = ref<Post[]>([])
  const total = ref(0)
  const variables = reactive<PaginationVariables>({
    limit: POSTS_PER_PAGE,
    offset: 0,
  })

  let isLoadingMore = false

  const { data, pending, error, refresh } = useLazyAsyncQuery<GetPostsResponse>(
    GET_POSTS,
    variables,
  )

  const hasMore = computed(() => posts.value.length < total.value)

  const canLoadMore = computed(
    () => !isLoadingMore && !pending.value && hasMore.value,
  )

  const initialize = async (): Promise<void> => {
    await refresh()
    posts.value = data.value?.blogPostCollection?.items ?? []
    total.value = data.value?.blogPostCollection?.total ?? 0
  }

  const loadMore = async (): Promise<void> => {
    if (!canLoadMore.value) return

    isLoadingMore = true

    try {
      variables.offset = posts.value.length
      await refresh()

      const newItems = data.value?.blogPostCollection?.items ?? []
      if (newItems.length > 0) {
        posts.value.push(...newItems)
        total.value = data.value?.blogPostCollection?.total ?? total.value
      }
    } finally {
      isLoadingMore = false
    }
  }

  return {
    posts: posts,
    isLoading: readonly(pending),
    error: readonly(error),
    hasMore: readonly(hasMore),
    loadMore: loadMore,
    initialize,
  }
}
