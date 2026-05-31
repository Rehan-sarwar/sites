import { Metadata } from 'next';
import { getPosts } from '@/lib/graphql';
import { Post } from '@/types';
import PostCard from '@/components/PostCard';

export const metadata: Metadata = {
  title: 'All Posts',
  description: 'Browse all our articles about dog breeds, training, health, and nutrition.',
  openGraph: {
    title: 'All Posts | DogBlog',
    description: 'Browse all our articles about dog breeds, training, health, and nutrition.',
  },
};

export default async function PostsPage() {
  let posts: Post[] = [];
  try {
    const result = await getPosts(50);
    posts = result.nodes;
  } catch {
    // Graceful degradation
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            All Posts
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Explore our collection of articles dedicated to helping you and your dog live your best lives together.
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📝</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              No Posts Yet
            </h2>
            <p className="text-gray-600">
              We haven't published any articles yet. Check back soon!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}