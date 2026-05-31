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
      getFeaturedPosts(), getLatestPosts(), getCategories(),
    ]);
    
    // Home page par posts ki limit 4 set ki gayi hai
    if (featuredResult.status === 'fulfilled') featuredPosts = featuredResult.value.slice(0, 4);
    if (latestResult.status === 'fulfilled') latestPosts = latestResult.value.slice(0, 4);
    if (categoriesResult.status === 'fulfilled') categories = categoriesResult.value.nodes;
  } catch {}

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