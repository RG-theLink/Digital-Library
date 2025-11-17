import { Category, SubCategory } from '../types/category';
import { Resource } from '../types/resource';
import { categories } from '../data/categories';
import { resources } from '../data/resources';

/**
 * DataService provides methods to access and filter the static content data
 */
export class DataService {
  /**
   * Returns all categories with their sub-categories
   */
  static getAllCategories(): Category[] {
    return categories;
  }

  /**
   * Finds a category by its slug
   * @param slug - The category slug to search for
   * @returns The matching category or undefined if not found
   */
  static getCategoryBySlug(slug: string): Category | undefined {
    return categories.find(category => category.slug === slug);
  }

  /**
   * Finds a sub-category by category slug and sub-category slug
   * @param categorySlug - The parent category slug
   * @param subSlug - The sub-category slug to search for
   * @returns The matching sub-category or undefined if not found
   */
  static getSubCategoryBySlug(categorySlug: string, subSlug: string): SubCategory | undefined {
    const category = this.getCategoryBySlug(categorySlug);
    if (!category) {
      return undefined;
    }
    return category.subCategories.find(subCategory => subCategory.slug === subSlug);
  }

  /**
   * Returns all resources for a specific sub-category
   * @param subCategoryId - The sub-category ID to filter by
   * @returns Array of resources belonging to the sub-category
   */
  static getResourcesBySubCategory(subCategoryId: string): Resource[] {
    return resources.filter(resource => resource.subCategoryId === subCategoryId);
  }

  /**
   * Returns featured resources with an optional limit
   * @param limit - Maximum number of featured resources to return (default: 6)
   * @returns Array of featured resources
   */
  static getFeaturedResources(limit: number = 6): Resource[] {
    return resources
      .filter(resource => resource.featured === true)
      .slice(0, limit);
  }

  /**
   * Searches resources by query string against titles, descriptions, and category names
   * @param query - The search query string
   * @returns Array of resources matching the search query
   */
  static searchResources(query: string): Resource[] {
    if (!query || query.trim() === '') {
      return [];
    }

    const lowerQuery = query.toLowerCase().trim();

    return resources.filter(resource => {
      // Search in resource title
      const titleMatch = resource.title.toLowerCase().includes(lowerQuery);
      
      // Search in resource description
      const descriptionMatch = resource.description.toLowerCase().includes(lowerQuery);

      // Search in category and sub-category names
      const subCategory = this.getSubCategoryById(resource.subCategoryId);
      const categoryMatch = subCategory 
        ? this.getCategoryBySubCategoryId(resource.subCategoryId)?.name.toLowerCase().includes(lowerQuery) || false
        : false;
      const subCategoryMatch = subCategory?.name.toLowerCase().includes(lowerQuery) || false;

      return titleMatch || descriptionMatch || categoryMatch || subCategoryMatch;
    });
  }

  /**
   * Helper method to find a sub-category by its ID
   * @param subCategoryId - The sub-category ID to search for
   * @returns The matching sub-category or undefined if not found
   */
  private static getSubCategoryById(subCategoryId: string): SubCategory | undefined {
    for (const category of categories) {
      const subCategory = category.subCategories.find(sub => sub.id === subCategoryId);
      if (subCategory) {
        return subCategory;
      }
    }
    return undefined;
  }

  /**
   * Helper method to find a category by sub-category ID
   * @param subCategoryId - The sub-category ID to search for
   * @returns The parent category or undefined if not found
   */
  private static getCategoryBySubCategoryId(subCategoryId: string): Category | undefined {
    return categories.find(category => 
      category.subCategories.some(sub => sub.id === subCategoryId)
    );
  }
}
