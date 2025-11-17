# Design Document

## Overview

The Curated Digital Library is a React TypeScript single-page application (SPA) that delivers a premium educational resource browsing experience. The architecture emphasizes component reusability, type safety, and performance optimization while maintaining elegant visual design through modern CSS techniques and smooth animations.

### Technology Stack

- **Frontend Framework**: React 18+ with TypeScript
- **Routing**: React Router v6
- **Styling**: CSS Modules with CSS Variables for theming
- **State Management**: React Context API for global state, local state for component-specific data
- **Build Tool**: Vite for fast development and optimized production builds
- **Media Embedding**: React Player for video, PDF.js for PDF rendering, native HTML5 audio elements

## Architecture

### High-Level Structure

```
src/
├── components/          # Reusable UI components
│   ├── common/         # Shared components (Button, Card, etc.)
│   ├── layout/         # Layout components (Header, Footer, Navigation)
│   └── features/       # Feature-specific components
├── pages/              # Route-level page components
├── types/              # TypeScript type definitions
├── data/               # Static data and content configuration
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
├── styles/             # Global styles and CSS variables
└── App.tsx             # Root application component
```

### Component Hierarchy

```
App
├── Layout
│   ├── Header (Navigation)
│   ├── Main (Route Content)
│   └── Footer
├── HomePage
│   ├── HeroSection
│   ├── CategoryGrid
│   │   └── CategoryCard (multiple)
│   └── FeaturedSection
│       └── ResourceCard (multiple)
├── CategoriesPage
│   └── CategoryList
│       └── CategoryCard (multiple)
├── CategoryLandingPage
│   ├── CategoryHero
│   └── SubCategoryGrid
│       └── SubCategoryCard (multiple)
└── ResourceOutlinePage
    └── ResourceList
        └── ResourceCard (multiple)
            ├── VideoEmbed
            ├── PDFEmbed
            └── AudioEmbed
```

## Components and Interfaces

### Core Data Models

```typescript
// types/category.ts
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

// types/resource.ts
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
```

### Key Components

#### 1. CategoryCard Component

**Purpose**: Displays a category or sub-category with hover effects

**Props Interface**:
```typescript
interface CategoryCardProps {
  title: string;
  description?: string;
  imageUrl?: string;
  icon?: string;
  onClick: () => void;
  variant: 'main' | 'sub';
}
```

**Styling Approach**: CSS Modules with transform animations on hover

#### 2. ResourceCard Component

**Purpose**: Displays individual learning resources with embedded media

**Props Interface**:
```typescript
interface ResourceCardProps {
  resource: Resource;
  variant: 'full' | 'featured';
}
```

**Behavior**: 
- Conditionally renders appropriate embed component based on resource type
- Lazy loads embedded content for performance
- Provides fallback UI for loading states

#### 3. HeroSection Component

**Purpose**: Homepage hero with headline and search functionality

**Props Interface**:
```typescript
interface HeroSectionProps {
  headline: string;
  onSearch: (query: string) => void;
}
```

**Features**:
- Debounced search input (300ms delay)
- Background image with overlay gradient
- Responsive typography scaling

#### 4. Navigation Component

**Purpose**: Responsive navigation bar with active route highlighting

**State Management**: Uses React Router's `useLocation` hook for active state

**Responsive Behavior**:
- Desktop: Horizontal navigation bar
- Mobile (<768px): Hamburger menu with slide-in drawer

### Embed Components

#### VideoEmbed
- Uses `react-player` library for YouTube, Vimeo support
- Responsive 16:9 aspect ratio container
- Lazy loading with intersection observer

#### PDFEmbed
- Uses `react-pdf` wrapper around PDF.js
- Pagination controls for multi-page documents
- Download button for offline access

#### AudioEmbed
- Native HTML5 audio element with custom controls
- Styled to match design system
- Progress bar and playback controls

## Data Models

### Content Data Structure

Content is stored in TypeScript files as structured data objects, allowing for type safety and easy maintenance:

```typescript
// data/categories.ts
export const categories: Category[] = [
  {
    id: 'science',
    name: 'Science & Technology',
    slug: 'science-technology',
    description: 'Explore the natural world and technological innovation',
    imageUrl: '/images/categories/science.jpg',
    subCategories: [
      {
        id: 'physics',
        name: 'Physics',
        slug: 'physics',
        description: 'Study of matter, energy, and the fundamental forces',
        icon: 'atom',
        categoryId: 'science'
      }
      // ... more sub-categories
    ]
  }
  // ... more categories
];

// data/resources.ts
export const resources: Resource[] = [
  {
    id: 'res-001',
    title: 'What is Gravity?',
    type: ResourceType.PDF,
    description: 'A comprehensive introduction to gravitational forces',
    url: 'https://example.com/gravity.pdf',
    subCategoryId: 'physics',
    featured: true
  }
  // ... more resources
];
```

### Data Access Layer

```typescript
// utils/dataService.ts
export class DataService {
  static getAllCategories(): Category[] { }
  static getCategoryBySlug(slug: string): Category | undefined { }
  static getSubCategoryBySlug(categorySlug: string, subSlug: string): SubCategory | undefined { }
  static getResourcesBySubCategory(subCategoryId: string): Resource[] { }
  static getFeaturedResources(limit: number): Resource[] { }
  static searchResources(query: string): Resource[] { }
}
```

## Styling and Theming

### CSS Variables (Design Tokens)

```css
:root {
  /* Typography */
  --font-body: 'Inter', -apple-system, sans-serif;
  --font-heading: 'Playfair Display', Georgia, serif;
  
  /* Colors */
  --color-background: #FFFFFF;
  --color-surface: #F8F9FA;
  --color-text-primary: #1A1A1A;
  --color-text-secondary: #6B7280;
  --color-accent-primary: #3B82F6;
  --color-accent-secondary: #8B5CF6;
  --color-accent-tertiary: #10B981;
  
  /* Spacing */
  --spacing-xs: 0.5rem;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  --spacing-lg: 2rem;
  --spacing-xl: 3rem;
  --spacing-2xl: 4rem;
  
  /* Border Radius */
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  
  /* Shadows */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
  --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
  
  /* Transitions */
  --transition-fast: 150ms ease-in-out;
  --transition-base: 300ms ease-in-out;
}
```

### Responsive Breakpoints

```typescript
export const breakpoints = {
  mobile: '320px',
  tablet: '768px',
  desktop: '1024px',
  wide: '1440px'
};
```

### Animation Patterns

**Hover Effects**:
- Category cards: `transform: scale(1.05)` with 300ms transition
- Buttons: Background color shift with 150ms transition
- Links: Underline slide-in effect

**Page Transitions**:
- Fade-in on route change (200ms)
- Staggered animation for card grids (50ms delay between items)

## Routing Structure

```typescript
// App.tsx routing configuration
const routes = [
  { path: '/', element: <HomePage /> },
  { path: '/categories', element: <CategoriesPage /> },
  { path: '/categories/:categorySlug', element: <CategoryLandingPage /> },
  { path: '/categories/:categorySlug/:subCategorySlug', element: <ResourceOutlinePage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/contact', element: <ContactPage /> },
  { path: '*', element: <NotFoundPage /> }
];
```

## Error Handling

### Error Boundaries

Implement React Error Boundaries at strategic levels:
- Root level: Catches catastrophic errors, displays fallback UI
- Route level: Catches page-specific errors, allows navigation to other pages
- Component level: Catches errors in complex components (embed players)

### Error States

**Resource Loading Failures**:
- Display friendly error message within Resource Card
- Provide "Try Again" button
- Log error details for debugging

**404 Handling**:
- Custom NotFoundPage with navigation suggestions
- Breadcrumb trail showing user's path
- Search functionality to find intended content

**Network Errors**:
- Retry mechanism with exponential backoff
- Offline indicator in header
- Cached content display when available

## Performance Optimization

### Code Splitting

```typescript
// Lazy load route components
const HomePage = lazy(() => import('./pages/HomePage'));
const CategoryLandingPage = lazy(() => import('./pages/CategoryLandingPage'));
const ResourceOutlinePage = lazy(() => import('./pages/ResourceOutlinePage'));
```

### Image Optimization

- Use WebP format with JPEG fallback
- Implement lazy loading with Intersection Observer
- Provide multiple image sizes for responsive images
- Use blur-up placeholder technique for hero images

### Resource Embedding Strategy

- Lazy load embed components only when visible (Intersection Observer)
- Defer loading of non-critical resources below the fold
- Implement click-to-load for heavy embeds (videos)

### Bundle Optimization

- Tree-shaking unused code
- Minimize third-party dependencies
- Use dynamic imports for large libraries (PDF.js, React Player)

## Accessibility

### WCAG 2.1 AA Compliance

**Keyboard Navigation**:
- All interactive elements accessible via Tab key
- Focus indicators with 3:1 contrast ratio
- Skip-to-content link for screen readers

**Screen Reader Support**:
- Semantic HTML elements (nav, main, article, section)
- ARIA labels for icon-only buttons
- Alt text for all images
- Live regions for dynamic content updates

**Color Contrast**:
- Text: Minimum 4.5:1 contrast ratio
- Large text (18pt+): Minimum 3:1 contrast ratio
- Interactive elements: Minimum 3:1 contrast ratio

**Focus Management**:
- Focus trap in mobile navigation drawer
- Focus restoration after modal close
- Logical tab order throughout application

## Testing Strategy

### Unit Testing

**Framework**: Vitest with React Testing Library

**Coverage Targets**:
- Utility functions: 90%+ coverage
- Data service layer: 85%+ coverage
- Custom hooks: 80%+ coverage

**Test Examples**:
```typescript
// DataService.test.ts
describe('DataService', () => {
  it('should return category by slug', () => {
    const category = DataService.getCategoryBySlug('science-technology');
    expect(category).toBeDefined();
    expect(category?.name).toBe('Science & Technology');
  });
  
  it('should filter resources by search query', () => {
    const results = DataService.searchResources('physics');
    expect(results.length).toBeGreaterThan(0);
    expect(results[0].title.toLowerCase()).toContain('physics');
  });
});
```

### Component Testing

**Focus Areas**:
- Component rendering with various props
- User interaction handling (clicks, hovers, form submissions)
- Conditional rendering logic
- Accessibility attributes

**Example**:
```typescript
// CategoryCard.test.tsx
describe('CategoryCard', () => {
  it('should apply hover effect on mouse enter', () => {
    const { container } = render(
      <CategoryCard title="Science" onClick={() => {}} variant="main" />
    );
    const card = container.firstChild;
    fireEvent.mouseEnter(card);
    expect(card).toHaveClass('card--hover');
  });
});
```

### Integration Testing

**Scenarios**:
- Complete user flows (homepage → category → sub-category → resource)
- Search functionality end-to-end
- Navigation between routes
- Responsive behavior at different breakpoints

### Visual Regression Testing

- Capture screenshots of key pages at multiple breakpoints
- Compare against baseline images
- Flag visual changes for manual review

## Security Considerations

### Content Security Policy

```typescript
// Vite configuration
export default defineConfig({
  server: {
    headers: {
      'Content-Security-Policy': "default-src 'self'; img-src 'self' https:; media-src 'self' https:; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';"
    }
  }
});
```

### External Resource Embedding

- Whitelist trusted domains for video embeds (YouTube, Vimeo)
- Sanitize any user-generated content (search queries)
- Use HTTPS for all external resources
- Implement iframe sandboxing for untrusted embeds

### Dependency Management

- Regular security audits with `npm audit`
- Automated dependency updates with Dependabot
- Pin major versions to prevent breaking changes

## Deployment and Build

### Build Configuration

```typescript
// vite.config.ts
export default defineConfig({
  build: {
    target: 'es2015',
    outDir: 'dist',
    sourcemap: false,
    minify: 'terser',
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'ui-components': ['./src/components'],
        }
      }
    }
  }
});
```

### Environment Variables

```
VITE_APP_TITLE=Curated Digital Library
VITE_API_BASE_URL=https://api.example.com
VITE_ANALYTICS_ID=UA-XXXXXXXXX-X
```

### Static Hosting

Optimized for deployment on:
- Vercel (recommended for React SPAs)
- Netlify
- AWS S3 + CloudFront
- GitHub Pages

### Performance Targets

- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Time to Interactive (TTI): < 3.5s
- Cumulative Layout Shift (CLS): < 0.1
- Lighthouse Score: 90+ across all categories
