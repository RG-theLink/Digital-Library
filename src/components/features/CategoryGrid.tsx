import React from 'react';
import { Category } from '../../types/category';
import { CategoryCard } from './CategoryCard';
import styles from './CategoryGrid.module.css';

interface CategoryGridProps {
  categories: Category[];
  onCategoryClick: (categorySlug: string) => void;
}

export const CategoryGrid: React.FC<CategoryGridProps> = ({ categories, onCategoryClick }) => {
  return (
    <section className={styles.categoryGrid}>
      <h2 className={styles.sectionTitle}>Explore Categories</h2>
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
              onClick={() => onCategoryClick(category.slug)}
              variant="main"
            />
          </div>
        ))}
      </div>
    </section>
  );
};
