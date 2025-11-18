import React from 'react';
import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { DataService } from '../utils/dataService';
import { SubCategoryCard } from '../components/features/SubCategoryCard';
import styles from './CategoryLandingPage.module.css';

export const CategoryLandingPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();
  const navigate = useNavigate();

  // Fetch category data using the slug from URL params
  const category = categorySlug ? DataService.getCategoryBySlug(categorySlug) : undefined;

  // Handle invalid category slugs with 404 redirect
  if (!category) {
    return <Navigate to="/404" replace />;
  }

  // Handle sub-category click - navigate to resource outline page
  const handleSubCategoryClick = (subCategorySlug: string) => {
    navigate(`/categories/${categorySlug}/${subCategorySlug}`);
  };

  return (
    <div className={styles.categoryLandingPage}>
      {/* Category hero banner with background image */}
      <section 
        className={styles.hero}
        style={{ backgroundImage: `url(${category.imageUrl})` }}
        aria-label={`${category.name} category overview`}
      >
        <div className={styles.heroOverlay}>
          <div className={styles.heroContent}>
            <h1 className={styles.categoryTitle}>{category.name}</h1>
            <p className={styles.categoryDescription}>{category.description}</p>
          </div>
        </div>
      </section>

      {/* Sub-categories grid */}
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>Explore Topics</h2>
        <section aria-label="Sub-categories">
          <div className={styles.grid}>
            {category.subCategories.map((subCategory, index) => (
              <div
                key={subCategory.id}
                className={styles.gridItem}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <SubCategoryCard
                  title={subCategory.name}
                  description={subCategory.description}
                  icon={subCategory.icon}
                  onClick={() => handleSubCategoryClick(subCategory.slug)}
                />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
