import type { Post } from "#shared/types/post";

const GET_POSTS = gql`
  query GetPostsWithPagination($limit: Int!, $skip: Int!) {
    blogPostCollection(limit: $limit, skip: $skip, order: publishDate_DESC) {
      total
      items {
        sys {
          id
        }
        title
        slug
        publishDate
        description
        heroImage {
          url
        }
      }
    }
  }
`;

export function usePostsPaginated(limit = 6) {
  const posts = ref<Post[]>([]);
  const queryVariables = reactive({ limit, skip: 0 });
  let total = 0;

  const { result, loading, error, refetch } = useQuery(
    GET_POSTS,
    queryVariables,
  );

  const remaining = computed(() => Math.max(total - posts.value.length, 0));

  watch(() => result.value?.blogPostCollection, (collection) => {
      if (!collection) return;
      total = collection.total;
      const items: Post[] = collection.items ?? [];
      const existingIds = new Set(posts.value.map((p) => p.sys.id));
      const newItems = items.filter((item) => !existingIds.has(item.sys.id));
      posts.value.push(...newItems);
    },
    { immediate: true },
  );

  async function fetchNext() {
    if (loading.value || (total > 0 && remaining.value === 0)) return;
    queryVariables.skip += limit;
    await refetch();
  }

  return {
    posts: readonly(posts),
    remaining: readonly(remaining),
    isLoading: loading,
    error,
    fetchNext,
  };
}
