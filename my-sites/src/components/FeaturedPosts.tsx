import { Post } from '@/types';
import PostCard from './PostCard';

interface FeaturedPostsProps {
  posts: Post[];
}

export default function FeaturedPosts({ posts }: FeaturedPostsProps) {
  if (!posts || posts.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Puppy Posts
          </h2>
          <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
            Essential guides and tips for your new little furry friend
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} variant="featured" />
          ))}
        </div>
      </div>
    </section>
  );
}