import React, { useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useSearch } from '../hooks/useSearch';
import { ResourceCard } from '../components/features/ResourceCard';
import { DataService } from '../utils/dataService';
import { Resource } from '../types/resource';
import styles from './SearchResultsPage.module.css';

interface ResourceWithContext extends Resource {
  categoryName?: string;
  categorySlug?: string;
  subCategoryName?: string;
  subCategorySlug?: string;
}

const highlightText = (text: string, query: string): React.ReactNode => {
  if (!query.trim()) {
    return text;
  }

  const parts = text.split(new RegExp(`(${query})`, 'gi'));
  return parts.map((part, index) => 
    part.toLowerCase() === query.toLowerCase() 
      ? <mark key={index} className={styles.highlight}>{part}</mark>
      : part
  );
};

export const SearchResultsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '';
  
  const { query, results, isSearching, performSearch } = useSearch(queryParam);

  // Perform search when query parameter changes
  useEffect(() => {
    if (queryParam) {
      performSearch(queryParam);
    }
  }, [queryParam, performSearch]);

  // Enrich results with category context
  const enrichedResults: ResourceWithContext[] = useMemo(() => {
    return results.map(resource => {
      const categories = DataService.getAllCategories();
      
      for (const category of categories) {
        const subCategory = category.subCategories.find(
          sub => sub.id === resource.subCategoryId
        );
        
        if (subCategory) {
          return {
            ...resource,
            categoryName: category.name,
            categorySlug: category.slug,
            subCategoryName: subCategory.name,
            subCategorySlug: subCategory.slug,
          };
        }
      }
      
      return resource;
    });
  }, [results]);

  return (
    <div className={styles.searchResultsPage}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Search Results</h1>
          {query && (
            <p className={styles.queryText}>
              Showing results for: <strong>"{query}"</strong>
            </p>
          )}
          {!isSearching && (
            <p className={styles.resultCount}>
              {results.length} {results.length === 1 ? 'result' : 'results'} found
            </p>
          )}
        </header>

        {isSearching ? (
          <div className={styles.loading} role="status" aria-live="polite">
            <p>Searching...</p>
          </div>
        ) : results.length > 0 ? (
          <section className={styles.results} aria-label="Search results">
            {enrichedResults.map((resource, index) => (
              <article 
                key={resource.id} 
                className={styles.resultItem}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {resource.categoryName && resource.subCategoryName && (
                  <nav className={styles.breadcrumb} aria-label="Breadcrumb">
                    <Link 
                      to={`/categories/${resource.categorySlug}`}
                      className={styles.breadcrumbLink}
                    >
                      {highlightText(resource.categoryName, query)}
                    </Link>
                    <span className={styles.breadcrumbSeparator} aria-hidden="true">/</span>
                    <Link 
                      to={`/categories/${resource.categorySlug}/${resource.subCategorySlug}`}
                      className={styles.breadcrumbLink}
                    >
                      {highlightText(resource.subCategoryName, query)}
                    </Link>
                  </nav>
                )}
                <div className={styles.resourceCardWrapper}>
                  <ResourceCard resource={resource} variant="featured" />
                </div>
              </article>
            ))}
          </section>
        ) : (
          <section className={styles.noResults} role="status">
            <div className={styles.noResultsIcon} aria-hidden="true">🔍</div>
            <h2 className={styles.noResultsTitle}>No results found</h2>
            <p className={styles.noResultsText}>
              We couldn't find any resources matching "{query}".
            </p>
            <div className={styles.suggestions}>
              <h3 className={styles.suggestionsTitle}>Try these suggestions:</h3>
              <ul className={styles.suggestionsList}>
                <li>Check your spelling</li>
                <li>Try different or more general keywords</li>
                <li>Browse our <Link to="/categories" className={styles.link}>categories</Link></li>
                <li>Return to the <Link to="/" className={styles.link}>homepage</Link></li>
              </ul>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
