import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCategories, getPosts } from '@/lib/graphql';
import { Post } from '@/types';
import PostCard from '@/components/PostCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  try {
    const cats = await getCategories();
    return cats.nodes.map((c) => ({ slug: c.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const categoryName = slug.replace(/-/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase());

  return {
    title: categoryName + ' Articles',
    description: 'Browse our collection of articles about ' + categoryName.toLowerCase() + '. Expert tips and guides for dog owners.',
    openGraph: {
      title: categoryName + ' Articles | DogBlog',
      description: 'Browse our collection of articles about ' + categoryName.toLowerCase() + '.',
    },
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;

  let posts: Post[] = [];
  let categoryName = '';

  try {
    const categories = await getCategories();
    const category = categories.nodes.find((c) => c.slug === slug);
    if (!category) notFound();
    categoryName = category.name;

    const allPosts = await getPosts(100);
    posts = allPosts.nodes.filter((p) =>
      p.categories?.nodes.some((c) => c.slug === slug)
    );
  } catch {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            {categoryName}
          </h1>
          <p className="text-lg text-gray-600">
            Browse our articles about {categoryName.toLowerCase()}.
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {posts.map((p) => (
              <PostCard key={p.id} post={p} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📂</div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              No Articles Yet
            </h2>
            <p className="text-gray-600">
              We haven't published any articles in this category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}