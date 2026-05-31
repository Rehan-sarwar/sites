import { getFeaturedPosts, getLatestPosts, getCategories } from '@/lib/graphql';
import Hero from '@/components/Hero';
import FeaturedPosts from '@/components/FeaturedPosts';
import LatestPosts from '@/components/LatestPosts';
import CategoriesSection from '@/components/CategoriesSection';
import Newsletter from '@/components/Newsletter';

import { Post, Category } from '@/types';

export default async function HomePage() {
  let featuredPosts: Post[] = [];
  let latestPosts: Post[] = [];
  let categories: Category[] = [];

  try {
    const [featuredResult, latestResult, categoriesResult] = await Promise.allSettled([
      getFeaturedPosts(),
      getLatestPosts(),
      getCategories(),
    ]);

    if (featuredResult.status === 'fulfilled') {
      featuredPosts = featuredResult.value;
    }

    if (latestResult.status === 'fulfilled') {
      latestPosts = latestResult.value;
    }

    if (categoriesResult.status === 'fulfilled') {
      categories = categoriesResult.value.nodes;
    }
  } catch {
    // Graceful degradation - pages render with empty data
  }

  return (
    <>
      <Hero />
      <FeaturedPosts posts={featuredPosts} />
      <LatestPosts posts={latestPosts} />
      <CategoriesSection categories={categories} />
      <Newsletter />
    </>
  );
}