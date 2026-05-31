import { Metadata } from 'next';
import Link from 'next/link';
import { getPosts, getCategories } from '@/lib/graphql';

export const metadata: Metadata = {
  title: 'Sitemap',
  description: 'DogBlog Sitemap - Browse all pages and posts on DogBlog.',
};

export default async function SitemapPage() {
  let posts: { slug: string; title: string }[] = [];
  let categories: { slug: string; name: string }[] = [];

  try {
    const [postsResult, categoriesResult] = await Promise.allSettled([
      getPosts(100),
      getCategories(),
    ]);

    if (postsResult.status === 'fulfilled') {
      posts = postsResult.value.nodes.map((p) => ({ slug: p.slug, title: p.title }));
    }
    if (categoriesResult.status === 'fulfilled') {
      categories = categoriesResult.value.nodes.map((c) => ({ slug: c.slug, name: c.name }));
    }
  } catch {
    // Graceful degradation
  }

  const mainPages = [
    { href: '/', label: 'Home' },
    { href: '/posts', label: 'Blog & Explore' },
    { href: '/about', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">Sitemap</h1>
          <p className="text-lg text-gray-600">
            Browse all pages and posts available on DogBlog.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-10 space-y-8">
          <section>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">📄 Main Pages</h2>
            <ul className="space-y-2">
              {mainPages.map((page) => (
                <li key={page.href}>
                  <Link href={page.href} className="text-blue-500 hover:text-blue-600 hover:underline font-medium">
                    {page.label}
                  </Link>
                  <span className="text-gray-400 text-sm ml-2">({page.href})</span>
                </li>
              ))}
            </ul>
          </section>

          {categories.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">📂 Categories</h2>
              <div className="grid sm:grid-cols-2 gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/category/${cat.slug}`}
                    className="text-blue-500 hover:text-blue-600 hover:underline font-medium"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </section>
          )}

          {posts.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">📝 Posts ({posts.length})</h2>
              <ul className="space-y-2">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/posts/${post.slug}`}
                      className="text-blue-500 hover:text-blue-600 hover:underline font-medium"
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}