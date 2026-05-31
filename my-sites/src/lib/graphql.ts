import { Post, PostsResponse, CategoriesResponse, SinglePostResponse, CategoryPostsResponse, Category } from '@/types';

const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

if (!API_URL) {
  throw new Error('NEXT_PUBLIC_WORDPRESS_API_URL environment variable is not set');
}

async function fetchGraphQL<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  try {
    const response = await fetch(API_URL!, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      next: {
        revalidate: 60,
      },
    });

    if (!response.ok) {
      throw new Error(`GraphQL request failed with status ${response.status}`);
    }

    const json = await response.json();

    if (json.errors) {
      throw new Error(
        `GraphQL errors: ${json.errors.map((e: { message: string }) => e.message).join(', ')}`
      );
    }

    return json.data as T;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch from GraphQL API: ${error.message}`);
    }
    throw new Error('Unknown error occurred while fetching from GraphQL API');
  }
}

const GET_POSTS = `
  query GetPosts($first: Int!, $after: String, $search: String) {
    posts(first: $first, after: $after, where: { status: PUBLISH, search: $search }) {
      nodes {
        id
        title
        slug
        excerpt
        content
        date
        modified
        featuredImage {
          node {
            sourceUrl
            altText
            mediaDetails {
              width
              height
            }
          }
        }
        author {
          node {
            name
            avatar {
              url
            }
          }
        }
        categories {
          nodes {
            id
            name
            slug
            count
          }
        }
      }
      pageInfo {
        hasNextPage
        endCursor
      }
    }
  }
`;

const GET_POST = `
  query GetPost($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      id
      title
      slug
      excerpt
      content
      date
      modified
      featuredImage {
        node {
          sourceUrl
          altText
          mediaDetails {
            width
            height
          }
        }
      }
      author {
        node {
          name
          avatar {
            url
          }
        }
      }
      categories {
        nodes {
          id
          name
          slug
          count
        }
      }
    }
  }
`;

const GET_CATEGORY_POSTS = `
  query GetCategoryPosts($slug: ID!) {
    category(id: $slug, idType: SLUG) {
      id
      name
      slug
      description
      posts(first: 50, where: { status: PUBLISH }) {
        nodes {
          id
          title
          slug
          excerpt
          date
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
          author {
            node {
              name
            }
          }
          categories {
            nodes {
              id
              name
              slug
            }
          }
        }
      }
    }
  }
`;

const GET_CATEGORIES = `
  query GetCategories {
    categories(where: { hideEmpty: true }) {
      nodes {
        id
        name
        slug
        count
      }
    }
  }
`;

export async function getPosts(first: number = 10, after?: string, search?: string): Promise<PostsResponse['posts']> {
  const data = await fetchGraphQL<PostsResponse>(GET_POSTS, { first, after, search });
  return data.posts;
}

export async function getPost(slug: string): Promise<Post> {
  const data = await fetchGraphQL<SinglePostResponse>(GET_POST, { slug });
  if (!data.post) {
    throw new Error(`Post with slug "${slug}" not found`);
  }
  return data.post;
}

export async function getPostsByCategory(slug: string): Promise<Category | null> {
  const data = await fetchGraphQL<CategoryPostsResponse>(GET_CATEGORY_POSTS, { slug });
  return data.category;
}

export async function getCategories(): Promise<CategoriesResponse['categories']> {
  const data = await fetchGraphQL<CategoriesResponse>(GET_CATEGORIES);
  return data.categories;
}

export async function getFeaturedPosts(): Promise<Post[]> {
  const posts = await getPosts(4);
  return posts.nodes;
}

export async function getLatestPosts(): Promise<Post[]> {
  const posts = await getPosts(6);
  return posts.nodes;
}