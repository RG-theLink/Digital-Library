import React from 'react';
import { Resource } from '../../types/resource';
import { ResourceCard } from './ResourceCard';
import styles from './FeaturedSection.module.css';

interface FeaturedSectionProps {
  resources: Resource[];
  onResourceClick?: (resource: Resource) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({ 
  resources, 
  onResourceClick 
}) => {
  if (resources.length === 0) {
    return null;
  }

  return (
    <section className={styles.featuredSection}>
      <h2 className={styles.sectionTitle}>Featured Resources</h2>
      <div className={styles.grid}>
        {resources.map((resource, index) => (
          <div
            key={resource.id}
            className={styles.gridItem}
            style={{ animationDelay: `${index * 50}ms` }}
            onClick={() => onResourceClick?.(resource)}
          >
            <ResourceCard resource={resource} variant="featured" />
          </div>
        ))}
      </div>
    </section>
  );
};
