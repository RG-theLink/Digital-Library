export enum ResourceType {
  VIDEO = 'video',
  PDF = 'pdf',
  ARTICLE = 'article',
  PODCAST = 'podcast',
  AUDIO = 'audio'
}

export interface Resource {
  id: string;
  title: string;
  type: ResourceType;
  description: string;
  url: string;
  subCategoryId: string;
  embedUrl?: string;
  duration?: string;
  featured?: boolean;
}
