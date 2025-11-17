export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl: string;
  subCategories: SubCategory[];
}

export interface SubCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  categoryId: string;
}
