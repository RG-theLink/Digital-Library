import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { DataService } from '../utils/dataService';
import { ResourceCard } from '../components/features/ResourceCard';
import styles from './ResourceOutlinePage.module.css';

export const ResourceOutlinePage: React.FC = () => {
  const { categorySlug, subCategorySlug } = useParams<{ 
    categorySlug: string; 
    subCategorySlug: string;
  }>();

  // Fetch sub-category data using the slugs from URL params
  const subCategory = categorySlug && subCategorySlug 
    ? DataService.getSubCategoryBySlug(categorySlug, subCategorySlug)
    : undefined;

  // Fetch resources for this sub-category
  const resources = subCategory 
    ? DataService.getResourcesBySubCategory(subCategory.id)
    : [];

  // Handle invalid slugs with 404 redirect
  if (!subCategory) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className={styles.resourceOutlinePage}>
      {/* Sub-category header */}
      <section className={styles.header} aria-label="Sub-category information">
        <div className={styles.headerContent}>
          <h1 className={styles.title}>{subCategory.name}</h1>
          <p className={styles.description}>{subCategory.description}</p>
        </div>
      </section>

      {/* Resources list */}
      <div className={styles.container}>
        {resources.length > 0 ? (
          <section aria-label="Learning resources">
            <div className={styles.resourceList}>
              {resources.map((resource, index) => (
                <div 
                  key={resource.id} 
                  className={`${styles.resourceItem} ${index % 2 === 0 ? styles.even : styles.odd}`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <ResourceCard resource={resource} variant="full" />
                </div>
              ))}
            </div>
          </section>
        ) : (
          <div className={styles.emptyState} role="status">
            <p>No resources available in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};
