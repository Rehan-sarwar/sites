import { Metadata } from 'next';
import { getPosts, getCategories } from '@/lib/graphql';
import { Post } from '@/types';
import PostCard from '@/components/PostCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Blog & Explore',
  description: 'Explore our blog for expert tips on dog breeds, training, health, and nutrition.',
  openGraph: { title: 'Blog & Explore | DogNest', description: 'Explore our blog for expert tips on dog breeds, training, health, and nutrition.' },
};

export default async function PostsPage({ searchParams }: { searchParams: Promise<{ search?: string; category?: string }> }) {
  const { search, category } = await searchParams;
  let posts: Post[] = [];
  let categories: any[] = [];
  let activeCategoryName = "";
  const postsPerPage = 100; // Jitne articles hain sab dikhane ke liye high limit

  try { 
    // Let variables initialize as empty arrays to prevent "undefined" crashes
    let postsResult: any = { nodes: [] };
    let categoriesResult: any = { nodes: [] };

    try {
      // Dono functions ko safe tarike se aik sath call karein
      const [postsData, categoriesData] = await Promise.all([
        getPosts(postsPerPage, undefined, search || undefined, category || undefined).catch(err => {
          console.error("getPosts fail ho gaya:", err);
          return { nodes: [], pageInfo: { hasNextPage: false, endCursor: "" } }; // Fallback data
        }),
        getCategories().catch(err => {
          console.error("getCategories fail ho gaya:", err);
          return { nodes: [] }; // Fallback data
        })
      ]);
      postsResult = postsData as any;
      categoriesResult = categoriesData as any;
    } catch (innerError) {
      console.error("Promise.all mein koi bara masla aya ha:", innerError);
    }

    posts = postsResult.nodes || [];
    categories = categoriesResult.nodes || [];

    if (category) {
      const foundCategory = categories.find(c => c.slug === category);
      activeCategoryName = foundCategory ? foundCategory.name : "";
    }
  } catch (error) {
    console.error("Error fetching posts:", error);
  }

  return (
    <div suppressHydrationWarning className="min-h-screen bg-gray-50 py-12 sm:py-16">
      <div suppressHydrationWarning className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div suppressHydrationWarning className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {search 
              ? `Search Results for "${search}"` 
              : category && activeCategoryName 
                ? `${activeCategoryName} Posts` 
                : 'Blog / Explore'}
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">Explore our collection of posts dedicated to helping you and your dog live your best lives together.</p>
        </div>

        {!search && categories.length > 0 && (
          <div suppressHydrationWarning className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Explore Topics</h2>
            <div suppressHydrationWarning className="flex flex-wrap justify-center gap-3">
              <Link
                href="/posts"
                className={`px-6 py-2 rounded-full border transition-all font-medium ${
                  !category 
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                    : 'bg-white border-gray-200 text-gray-700 hover:border-blue-500'
                }`}
              >
                All
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/posts?category=${cat.slug}${search ? `&search=${search}` : ''}`}
                  className={`px-6 py-2 rounded-full border transition-all font-medium ${
                    category === cat.slug 
                      ? 'bg-blue-600 border-blue-600 text-white shadow-md' 
                      : 'bg-white border-gray-200 text-gray-700 hover:border-blue-500'
                  }`}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        )}

        {posts.length > 0 ? (
          <div suppressHydrationWarning className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {posts.map(post => <PostCard key={post.id} post={post} />)}
          </div>
        ) : (
          <div suppressHydrationWarning className="text-center py-20">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">No Posts Yet</h2>
            <p className="text-gray-600">We haven't published any posts yet. Check back soon!</p>
          </div>
        )}
      </div>
    </div>
  );
}