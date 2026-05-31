import Image from 'next/image';
import Link from 'next/link';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
  variant?: 'default' | 'featured';
}

export default function PostCard({ post, variant = 'default' }: PostCardProps) {
  const isFeatured = variant === 'featured';
  const featuredImage = post.featuredImage?.node;

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article suppressHydrationWarning className={`relative overflow-hidden rounded-2xl bg-white transition-all duration-300 hover:shadow-xl border border-gray-100 ${isFeatured ? 'aspect-[16/10] sm:aspect-auto sm:h-[450px]' : 'h-full flex flex-col'}`}>
        {/* Image Section */}
        <div suppressHydrationWarning className={`relative overflow-hidden ${isFeatured ? 'absolute inset-0' : 'h-52 sm:h-64'}`}>
          {featuredImage?.sourceUrl ? (
            <Image
              src={featuredImage.sourceUrl}
              alt={featuredImage.altText || post.title}
              fill
              className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
              sizes={isFeatured ? "100vw" : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
              unoptimized={featuredImage.sourceUrl.includes('localhost') || featuredImage.sourceUrl.includes('127.0.0.1')}
            />
          ) : (
            <div suppressHydrationWarning className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400 font-medium">
              No Image Available
            </div>
          )}
          
          {isFeatured && (
            <div suppressHydrationWarning className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          )}
        </div>

        {/* Content Section */}
        <div suppressHydrationWarning className={isFeatured ? 'absolute bottom-0 left-0 right-0 p-8 text-white' : 'p-6 flex flex-col flex-grow'}>
          <div suppressHydrationWarning className="flex items-center gap-2 mb-4">
            {post.categories?.nodes[0] && (
              <span className={`text-[11px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${isFeatured ? 'bg-yellow-400 text-blue-900' : 'bg-blue-50 text-blue-600'}`}>
                {post.categories.nodes[0].name}
              </span>
            )}
          </div>
          
          <h3 className={`font-bold leading-tight transition-colors ${isFeatured ? 'text-2xl sm:text-3xl mb-3' : 'text-xl mb-4 text-gray-900 group-hover:text-blue-600'}`}>
            {post.title}
          </h3>
          
          <div suppressHydrationWarning className={`mt-auto flex items-center gap-3 text-xs font-semibold ${isFeatured ? 'text-gray-300' : 'text-gray-400'}`}>
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </time>
          </div>
        </div>
      </article>
    </Link>
  );
}