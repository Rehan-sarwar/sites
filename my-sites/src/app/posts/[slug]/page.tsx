import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { getPost, getPosts } from '@/lib/graphql';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const posts = await getPosts(100);
    return posts.nodes.map((post: any) => ({
      slug: post.slug,
    }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  try {
    const { slug } = await params;
    const post = await getPost(slug).catch(() => null);

    if (!post) {
      return { title: 'Post Not Found' };
    }

    return {
      title: post.seo?.title || post.title,
      description: post.seo?.metaDesc || post.excerpt?.replace(/<[^>]*>/g, '').substring(0, 160),
      openGraph: {
        title: post.seo?.opengraphTitle || post.title,
        description: post.seo?.opengraphDescription || post.excerpt?.replace(/<[^>]*>/g, '').substring(0, 160),
        images: post.featuredImage?.node?.sourceUrl ? [post.featuredImage.node.sourceUrl] : [],
      },
      twitter: {
        card: 'summary_large_image',
        title: post.seo?.twitterTitle || post.title,
        description: post.seo?.twitterDescription,
      },
    };
  } catch {
    return { title: 'Post Not Found' };
  }
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;

  const post = await getPost(slug).catch(() => null);

  if (!post) {
    notFound();
  }

  const formattedDate = new Date(post.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="min-h-screen bg-white pb-20">
      {/* Hero Header */}
      <header className="relative h-[60vh] min-h-[400px] w-full bg-gray-900 overflow-hidden">
        {post.featuredImage?.node?.sourceUrl ? (
          <Image
            src={post.featuredImage.node.sourceUrl}
            alt={post.featuredImage.node.altText || post.title}
            fill
            priority
            className="object-cover opacity-60"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800" />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-6 text-center">
            {post.categories?.nodes?.[0] && (
              <span className="inline-block px-4 py-1.5 text-xs font-bold text-white bg-blue-600 rounded-full mb-6 uppercase tracking-widest">
                {post.categories.nodes[0].name}
              </span>
            )}
            <h1 className="text-4xl sm:text-6xl font-black text-white mb-6 leading-[1.1] tracking-tight">
              {post.title}
            </h1>
            <div className="flex items-center justify-center text-gray-300 space-x-3 text-sm font-medium">
              {post.author?.node?.name && (
                <span className="text-white">{post.author.node.name}</span>
              )}
              <span className="w-1 h-1 bg-gray-500 rounded-full" />
              <time dateTime={post.date}>{formattedDate}</time>
            </div>
          </div>
        </div>
      </header>

      {/* Main Article Content */}
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div 
          className="prose prose-lg prose-blue max-w-none shadow-none
            prose-headings:text-gray-900 prose-headings:font-black prose-headings:tracking-tight
            prose-p:text-gray-600 prose-p:leading-relaxed
            prose-img:rounded-3xl prose-img:shadow-lg"
          dangerouslySetInnerHTML={{ __html: post.content }} 
        />
      </div>
    </article>
  );
}