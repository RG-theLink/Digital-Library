import React from 'react';
import { useNavigate } from 'react-router-dom';
import { DataService } from '../utils/dataService';
import { CategoryCard } from '../components/features/CategoryCard';
import styles from './CategoriesPage.module.css';

export const CategoriesPage: React.FC = () => {
  const navigate = useNavigate();
  
  // Get all categories and sort alphabetically by name
  const categories = DataService.getAllCategories().sort((a, b) => 
    a.name.localeCompare(b.name)
  );

  const handleCategoryClick = (categorySlug: string) => {
    navigate(`/categories/${categorySlug}`);
  };

  return (
    <div className={styles.categoriesPage}>
      <div className={styles.container}>
        <h1 className={styles.pageTitle}>All Categories</h1>
        <p className={styles.subtitle}>
          Explore our curated collection of educational resources across diverse disciplines
        </p>
        
        <section aria-label="Category directory">
          <div className={styles.grid}>
            {categories.map((category, index) => (
              <div
                key={category.id}
                className={styles.gridItem}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CategoryCard
                  title={category.name}
                  description={category.description}
                  imageUrl={category.imageUrl}
                  onClick={() => handleCategoryClick(category.slug)}
                  variant="main"
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
