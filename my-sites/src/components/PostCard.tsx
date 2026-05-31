import Link from 'next/link';
import Image from 'next/image';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
  variant?: 'default' | 'featured';
}

export default function PostCard({ post, variant = 'default' }: PostCardProps) {
  const date = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });

  const excerpt = post.excerpt
    ? post.excerpt.replace(/<[^>]*>/g, '').substring(0, 150) + '...'
    : '';

  if (variant === 'featured') {
    return (
      <Link href={`/posts/${post.slug}`} className="group block">
        <article className="relative overflow-hidden rounded-[2rem] bg-gray-900 shadow-xl hover:shadow-2xl transition-all duration-500 h-full transform hover:-translate-y-2">
          <div className="relative h-[300px] sm:h-[350px] overflow-hidden">
            {post.featuredImage?.node?.sourceUrl ? (
              <Image
                src={post.featuredImage.node.sourceUrl}
                alt={post.featuredImage.node.altText || post.title}
                fill
                priority={variant === 'featured'}
                className="object-cover object-center opacity-80 group-hover:opacity-90 group-hover:scale-105 transition-all duration-1000 ease-in-out"
                sizes="(max-width: 1280px) 100vw, 80vw"
                unoptimized={post.featuredImage.node.sourceUrl.includes('localhost') || post.featuredImage.node.sourceUrl.includes('127.0.0.1')}
              />
            ) : (
              <Image
                src="https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=800"
                alt="DogBlog Default"
                fill
                className="object-cover opacity-60"
              />
            )}
            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-8">
            {post.categories?.nodes && post.categories.nodes.length > 0 && (
              <span className="inline-block px-4 py-1.5 text-[10px] font-black text-white bg-blue-600/30 backdrop-blur-md border border-white/20 rounded-full mb-4 uppercase tracking-[0.2em]">
                {post.categories.nodes[0].name}
              </span>
            )}
            <h3 className="text-3xl sm:text-5xl font-black text-white group-hover:text-yellow-300 transition-colors duration-300 leading-[1.1] tracking-tighter">
              {post.title}
            </h3>
            <div className="flex items-center mt-8 text-sm text-gray-300 font-semibold tracking-wide">
              {post.author?.node?.name && (
                <div className="flex items-center">
                  <span className="hover:text-white transition-colors">By {post.author.node.name}</span>
                  <span className="mx-3 w-1.5 h-1.5 bg-yellow-400 rounded-full" />
                </div>
              )}
              <time dateTime={post.date}>{date}</time>
            </div>
          </div>
          {/* Decorative tag */}
          <div className="absolute top-6 right-6">
            <div className="bg-yellow-400 text-blue-900 font-black text-[10px] px-3 py-1.5 rounded-xl transform rotate-12 shadow-2xl border border-yellow-200/50 uppercase tracking-tighter">
              FEATURED
            </div>
          </div>
        </article>
      </Link>
    );
  }

  return (
    <Link href={`/posts/${post.slug}`} className="group block">
      <article className="bg-white rounded-[1.5rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/5 transition-all duration-500 h-full flex flex-col transform hover:-translate-y-2">
        <div className="relative h-44 sm:h-48 overflow-hidden">
          {post.featuredImage?.node?.sourceUrl ? (
            <Image
              src={post.featuredImage.node.sourceUrl}
              alt={post.featuredImage.node.altText || post.title}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-1000 ease-in-out"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              unoptimized={post.featuredImage.node.sourceUrl.includes('localhost') || post.featuredImage.node.sourceUrl.includes('127.0.0.1')}
            />
          ) : (
            <div className="w-full h-full bg-blue-50/50 flex items-center justify-center">
               <Image
                src="https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=800"
                alt="DogBlog Default"
                fill
                className="object-cover opacity-40 group-hover:scale-105 transition-transform duration-1000"
              />
              <span className="relative z-10 text-4xl opacity-50">🐕</span>
            </div>
          )}
          {/* Overlay hover effect */}
          <div className="absolute inset-0 bg-blue-600/0 group-hover:bg-blue-600/5 transition-colors duration-500" />
        </div>
        <div className="p-5 flex flex-col flex-1">
          {post.categories?.nodes && post.categories.nodes.length > 0 && (
            <span className="inline-block self-start px-3 py-1 text-[10px] font-bold text-blue-600 bg-blue-50 border border-blue-100 rounded-lg mb-3 uppercase tracking-wider">
              {post.categories.nodes[0].name}
            </span>
          )}
          <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors duration-300 mb-3 line-clamp-2 leading-tight tracking-tight">
            {post.title}
          </h3>
          
          <div className="flex items-center justify-between pt-5 border-t border-gray-100/50">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-bold mb-0.5">{date}</span>
              <span className="text-xs font-bold text-gray-700">
                By {post.author?.node?.name || 'DogNest Team'}
              </span>
            </div>
            <div className="flex items-center text-blue-600 font-black text-[11px] tracking-tighter group-hover:translate-x-1 transition-transform duration-300">
              READ MORE
              <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </div>
          </div>
        </div>
        <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
           <time className="bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-md text-[10px] font-bold text-gray-600 uppercase tracking-tighter border border-gray-100" dateTime={post.date}>{date}</time>
        </div>
      </article>
    </Link>
  );
}