import React, { useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroSection } from '../components/features/HeroSection';
import { CategoryGrid } from '../components/features/CategoryGrid';
import { FeaturedSection } from '../components/features/FeaturedSection';
import { DataService } from '../utils/dataService';
import { prefetchRoute, preconnectDomains } from '../utils/prefetch';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  // Fetch categories and featured resources
  const categories = DataService.getAllCategories();
  const featuredResources = DataService.getFeaturedResources(6);

  // Prefetch likely next routes and preconnect to external domains
  useEffect(() => {
    // Prefetch categories page on idle
    if ('requestIdleCallback' in window) {
      requestIdleCallback(() => {
        prefetchRoute('/categories');
      });
    } else {
      setTimeout(() => prefetchRoute('/categories'), 1000);
    }

    // Preconnect to external media domains
    preconnectDomains([
      'https://www.youtube.com',
      'https://cdnjs.cloudflare.com',
    ]);
  }, []);

  // Handle search - navigate to search results page
  const handleSearch = useCallback((query: string) => {
    if (query.trim()) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
    }
  }, [navigate]);

  // Handle category click - navigate to category landing page
  const handleCategoryClick = useCallback((categorySlug: string) => {
    navigate(`/categories/${categorySlug}`);
  }, [navigate]);

  return (
    <>
      <HeroSection 
        headline="Discover Your Next Learning Adventure"
        onSearch={handleSearch}
      />
      <section aria-label="Browse categories">
        <CategoryGrid 
          categories={categories}
          onCategoryClick={handleCategoryClick}
        />
      </section>
      <section aria-label="Featured resources">
        <FeaturedSection 
          resources={featuredResources}
        />
      </section>
    </>
  );
};
