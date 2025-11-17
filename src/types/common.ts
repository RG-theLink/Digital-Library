import { Resource } from './resource';

export interface CategoryCardProps {
  title: string;
  description?: string;
  imageUrl?: string;
  icon?: string;
  onClick: () => void;
  variant: 'main' | 'sub';
}

export interface ResourceCardProps {
  resource: Resource;
  variant: 'full' | 'featured';
}

export interface HeroSectionProps {
  headline: string;
  onSearch: (query: string) => void;
}
