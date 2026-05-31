export interface Category {
  id: string;
  name: string;
  slug: string;
  count?: number;
  description?: string;
  posts?: {
    nodes: Post[];
  };
}

export interface FeaturedImage {
  node: {
    sourceUrl: string;
    altText: string;
    mediaDetails?: {
      width: number;
      height: number;
    };
  };
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  modified: string;
  featuredImage?: FeaturedImage | null;
  author?: {
    node: {
      name: string;
      avatar?: {
        url: string;
      };
    };
  };
  categories?: {
    nodes: Category[];
  };
  seo?: {
    title: string;
    metaDesc: string;
    opengraphTitle: string;
    opengraphDescription: string;
    opengraphImage: {
      sourceUrl: string;
    };
    twitterTitle: string;
    twitterDescription: string;
    twitterImage: {
      sourceUrl: string;
    };
  };
}

export interface PostsResponse {
  posts: {
    nodes: Post[];
    pageInfo: {
      hasNextPage: boolean;
      endCursor: string;
    };
  };
}

export interface PostResponse {
  post: Post;
}

export interface CategoryPostsResponse {
  category: Category | null;
}

export interface CategoriesResponse {
  categories: {
    nodes: Category[];
  };
}

export interface SinglePostResponse {
  post: Post;
}