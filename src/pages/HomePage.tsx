import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { HeroSection } from '../components/features/HeroSection';
import { CategoryGrid } from '../components/features/CategoryGrid';
import { FeaturedSection } from '../components/features/FeaturedSection';
import { DataService } from '../utils/dataService';
import styles from './HomePage.module.css';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  // Fetch categories and featured resources
  const categories = DataService.getAllCategories();
  const featuredResources = DataService.getFeaturedResources(6);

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
    <div className={styles.homePage}>
      <HeroSection 
        headline="Discover Your Next Learning Adventure"
        onSearch={handleSearch}
      />
      <CategoryGrid 
        categories={categories}
        onCategoryClick={handleCategoryClick}
      />
      <FeaturedSection 
        resources={featuredResources}
      />
    </div>
  );
};
