import Link from 'next/link';
import { Post } from '@/types';
import PostCard from './PostCard';

interface LatestPostsProps {
  posts: Post[];
}

export default function LatestPosts({ posts }: LatestPostsProps) {
  if (!posts || posts.length === 0) {
    return (
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Latest Posts
          </h2>
          <p className="text-gray-600">No posts available yet. Check back soon!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12 gap-6">
          <div>
            <div className="inline-block px-3 py-1 rounded-lg bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-4">
              Updates
            </div>
            <h2 className="text-4xl sm:text-5xl font-black text-gray-900 tracking-tight">
              Latest <span className="text-blue-600">Posts</span>
            </h2>
            <p className="mt-4 text-xl text-gray-500 max-w-xl font-medium leading-relaxed">
              Stay updated with our newest posts
            </p>
          </div>
          <Link
            href="/posts"
            className="group inline-flex items-center px-6 py-3 bg-gray-50 text-gray-900 hover:bg-blue-600 hover:text-white rounded-2xl font-bold transition-all duration-300 shadow-sm hover:shadow-xl hover:shadow-blue-500/20"
          >
            View All Posts
            <svg className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}