import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPost, getPosts } from '@/lib/graphql';

interface PostPageProps { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  try { const posts = await getPosts(50); return posts.nodes.map(p => ({ slug: p.slug })); } catch { return []; }
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = await getPost(slug);
    if (!post) throw new Error('Post not found');

    const title = post.title;
    const desc = post.excerpt?.replace(/<[^>]*>/g, '').substring(0, 160) || '';
    const img = post.featuredImage?.node?.sourceUrl;

    return {
      title: `${title} | DogNest`,
      description: desc,
      openGraph: {
        title,
        description: desc,
        type: 'article',
        publishedTime: post.date,
        images: img ? [{ url: img }] : ['/fallback-og.jpg'],
      },
      twitter: { card: 'summary_large_image', title, description: desc, images: img ? [img] : [] }
    };
  } catch { return { title: 'Post Not Found', description: 'The requested post could not be found.' }; }
}

// WordPress content ke headings mein IDs add karne ke liye function
function processHtmlContent(content: string) {
  if (!content) return '';
  return content.replace(/<h([2-3])([^>]*)>(.*?)<\/h\1>/g, (match, level, attrs, text) => {
    // Heading text se safe ID banayein
    const plainText = text.replace(/<[^>]*>/g, '');
    const id = plainText.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
    return `<h${level}${attrs} id="${id}">${text}</h${level}>`;
  });
}

function extractHeadings(content: string) {
  const headings: { id: string; text: string; level: string }[] = [];
  const regex = /<h([2-3])[^>]*>(.*?)<\/h\1>/g;
  let match;

  while ((match = regex.exec(content)) !== null) {
    const text = match[2].replace(/<[^>]*>/g, '');
    const id = text.toLowerCase().replace(/\s+/g, '-').replace(/[^\w-]/g, '');
    headings.push({ level: match[1], text, id });
  }
  return headings;
}

export default async function SinglePostPage({ params }: PostPageProps) {
  const resolvedParams = await params;
  // Slug ko decode aur lowercase karein taake 404 na aaye
  const slug = decodeURIComponent(resolvedParams.slug).toLowerCase();
  
  let post;
  try { post = await getPost(slug); } catch { notFound(); }
  if (!post) notFound();

  const headings = extractHeadings(post.content);
  const processedContent = processHtmlContent(post.content);

  const date = new Date(post.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const categories = post.categories?.nodes || [];

  return (
    <article className="min-h-screen bg-gray-50">
      {post.featuredImage?.node?.sourceUrl && (
        <div className="relative w-full h-[40vh] overflow-hidden">
          <Image 
            src={post.featuredImage.node.sourceUrl} 
            alt={post.featuredImage.node.altText || post.title} 
            fill 
            className="object-cover object-center" 
            priority 
            sizes="100vw"
            unoptimized={post.featuredImage.node.sourceUrl.includes('localhost') || post.featuredImage.node.sourceUrl.includes('127.0.0.1')}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 bg-white rounded-2xl shadow-xl p-6 sm:p-8 lg:p-12 mb-10">
        <header className="mb-10">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900 mb-6 leading-tight">{post.title}</h1>
          <div className="flex items-center gap-4 text-sm text-gray-500 border-b border-gray-100 pb-6">
            <time dateTime={post.date} suppressHydrationWarning>{date}</time>
            {post.author?.node?.name && <span>• By {post.author.node.name}</span>}
          </div>
        </header>

        {/* Table of Contents Section */}
        {headings.length > 0 && (
          <div className="mb-10 p-6 bg-blue-50/50 rounded-xl border border-blue-100">
            <h2 className="text-lg font-bold text-blue-900 mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" /></svg>
              Table of Contents
            </h2>
            <nav className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2">
              {headings.map((heading, i) => (
                <a key={i} href={`#${heading.id}`} className="text-sm text-blue-700 hover:text-blue-900 hover:underline transition-colors line-clamp-1">
                  {i + 1}. {heading.text}
                </a>
              ))}
            </nav>
          </div>
        )}

        <div className="post-content prose prose-blue prose-lg max-w-none 
                   prose-headings:text-gray-900 prose-p:text-gray-600 prose-img:rounded-xl" 
          dangerouslySetInnerHTML={{ __html: processedContent }} 
        />
        <div className="mt-12 pt-8 border-t border-gray-100 flex justify-between">
          <Link href="/posts" className="text-blue-500 hover:underline">← Back to Posts</Link>
          <Link href="/" className="text-gray-400 hover:underline">Home</Link>
        </div>
      </div>
    </article>
  );
}