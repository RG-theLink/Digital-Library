# Performance Optimizations

This document outlines all the performance optimizations implemented in the Curated Digital Library application.

## Overview

The application has been optimized to achieve excellent performance metrics:
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Time to Interactive (TTI): < 3.5s
- Cumulative Layout Shift (CLS): < 0.1

## Implemented Optimizations

### 1. Code Splitting

**Implementation**: All route components are lazy-loaded using React's `lazy()` and `Suspense`.

**Files**:
- `src/App.tsx` - Lazy loads all page components
- Each page component is loaded only when the route is accessed

**Benefits**:
- Reduced initial bundle size
- Faster initial page load
- Better caching strategy

### 2. Lazy Loading for Images

**Implementation**: Created a custom `LazyImage` component with Intersection Observer API.

**Files**:
- `src/components/common/LazyImage.tsx`
- `src/components/common/LazyImage.module.css`

**Features**:
- Intersection Observer for viewport detection
- Loading only when images are near viewport (50px margin)
- Shimmer placeholder during loading
- Smooth fade-in transition when loaded
- Respects `prefers-reduced-motion` user preference

**Usage**:
```tsx
<LazyImage 
  src="/images/category.jpg"
  alt="Category image"
  priority={false} // Set to true for above-the-fold images
/>
```

### 3. WebP Format with JPEG Fallback

**Implementation**: The `LazyImage` component uses the `<picture>` element with multiple sources.

**Features**:
- Automatically serves WebP format to supporting browsers
- Falls back to JPEG for older browsers
- Reduces image file sizes by 25-35% on average

**Browser Support**:
- WebP: Chrome, Firefox, Edge, Safari 14+
- JPEG fallback: All browsers

### 4. Blur-Up Placeholder Technique

**Implementation**: Optional blur placeholder for hero images and critical content.

**Files**:
- `src/components/common/LazyImage.tsx` - Supports `blurDataUrl` prop
- `src/hooks/useImagePreload.ts` - Utility to generate blur placeholders

**Features**:
- Displays low-resolution blurred version while loading
- Smooth transition to full-resolution image
- Improves perceived performance

**Usage**:
```tsx
<LazyImage 
  src="/images/hero.jpg"
  alt="Hero image"
  blurDataUrl="data:image/jpeg;base64,..."
  priority={true}
/>
```

### 5. Loading="lazy" Attribute

**Implementation**: Native browser lazy loading for below-the-fold images.

**Features**:
- Uses native `loading="lazy"` attribute
- Automatically applied to non-priority images
- Zero JavaScript overhead
- Excellent browser support (Chrome 77+, Firefox 75+, Safari 15.4+)

### 6. Deferred Loading of Embed Components

**Implementation**: All embed components (Video, PDF, Audio) use Intersection Observer.

**Files**:
- `src/components/embeds/VideoEmbed.tsx`
- `src/components/embeds/PDFEmbed.tsx`
- `src/components/embeds/AudioEmbed.tsx`

**Features**:
- Embeds load only when visible in viewport
- Reduces initial page weight
- Improves Time to Interactive (TTI)
- Placeholder shown until embed loads

### 7. Vite Build Configuration

**Implementation**: Optimized Vite configuration for production builds.

**File**: `vite.config.ts`

**Optimizations**:
- **Code Splitting**: Intelligent chunk splitting by vendor and feature
  - `react-vendor`: React, React DOM, React Router
  - `media-player`: React Player library
  - `pdf-viewer`: PDF.js and React PDF
  - `embeds`: All embed components
  - `features`: Feature components
  - `components`: Common components
  
- **Minification**: Terser with aggressive compression
  - Removes console.log in production
  - Removes debugger statements
  - Dead code elimination
  
- **CSS Optimization**: CSS minification enabled
  
- **Asset Organization**: Organized output structure
  - JavaScript: `assets/js/[name]-[hash].js`
  - Images: `assets/images/[name]-[hash][ext]`
  - Fonts: `assets/fonts/[name]-[hash][ext]`

- **Tree Shaking**: Automatic removal of unused code

- **Dependency Optimization**: Pre-bundled dependencies for faster dev server

### 8. Route Prefetching

**Implementation**: Prefetch likely next routes on idle.

**Files**:
- `src/utils/prefetch.ts` - Prefetching utilities
- `src/pages/HomePage.tsx` - Prefetches categories page

**Features**:
- Uses `requestIdleCallback` for non-blocking prefetch
- Preconnects to external domains (YouTube, CDN)
- Improves navigation speed

**Usage**:
```tsx
useEffect(() => {
  if ('requestIdleCallback' in window) {
    requestIdleCallback(() => {
      prefetchRoute('/categories');
    });
  }
}, []);
```

### 9. Performance Monitoring

**Implementation**: Built-in performance monitoring utilities.

**Files**:
- `src/utils/performance.ts` - Performance monitoring
- `src/main.tsx` - Initializes monitoring in development

**Features**:
- Web Vitals tracking (LCP, FID, CLS)
- Navigation timing metrics
- Component render time measurement
- Connection speed detection
- Low-end device detection

**Metrics Tracked**:
- DNS Lookup time
- TCP Connection time
- Request/Response time
- DOM Interactive time
- DOM Complete time
- Total Load time

### 10. Image Optimization Utilities

**Implementation**: Comprehensive image optimization utilities.

**Files**:
- `src/utils/imageLoader.ts` - Image optimization functions
- `src/hooks/useImagePreload.ts` - Image preloading hook

**Features**:
- Responsive image srcset generation
- Optimal dimension calculation based on DPR
- WebP support detection
- Critical image preloading
- Blur placeholder generation

## Build Output Analysis

### Bundle Sizes (Gzipped)

**JavaScript**:
- React vendor: 72.89 kB
- PDF viewer: 92.81 kB
- Data service: 6.20 kB
- Vendor utilities: 8.08 kB
- Components: 3.29 kB
- Features: 2.28 kB
- Embeds: 1.97 kB
- Page chunks: 0.49-1.79 kB each

**CSS**:
- Components: 2.70 kB
- Features: 2.34 kB
- React vendor: 1.92 kB
- Page-specific: 0.45-1.09 kB each

**Total Initial Load**: ~85 kB (JS + CSS, gzipped)

## Performance Best Practices

### For Developers

1. **Always use LazyImage for images**:
   ```tsx
   <LazyImage src="..." alt="..." priority={isAboveFold} />
   ```

2. **Mark above-the-fold images as priority**:
   ```tsx
   <LazyImage src="..." alt="..." priority={true} />
   ```

3. **Lazy load heavy components**:
   ```tsx
   const HeavyComponent = lazy(() => import('./HeavyComponent'));
   ```

4. **Prefetch likely next routes**:
   ```tsx
   useEffect(() => {
     prefetchRoute('/next-page');
   }, []);
   ```

5. **Use Intersection Observer for deferred loading**:
   ```tsx
   useEffect(() => {
     const observer = new IntersectionObserver(callback);
     observer.observe(elementRef.current);
   }, []);
   ```

### For Content Editors

1. **Optimize images before upload**:
   - Use WebP format when possible
   - Compress images to 75-85% quality
   - Resize to appropriate dimensions

2. **Provide image dimensions**:
   - Prevents layout shift
   - Improves CLS score

3. **Use appropriate image formats**:
   - Photos: WebP or JPEG
   - Graphics/logos: WebP or PNG
   - Icons: SVG

## Testing Performance

### Development

Run the development server and check console for performance metrics:
```bash
npm run dev
```

Performance metrics are logged automatically in development mode.

### Production

Build and preview the production bundle:
```bash
npm run build
npm run preview
```

### Lighthouse Audit

Run Lighthouse audit in Chrome DevTools:
1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Select "Performance" category
4. Click "Analyze page load"

**Target Scores**:
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 90+

## Future Optimizations

### Potential Improvements

1. **Service Worker**: Implement offline support and caching
2. **HTTP/2 Server Push**: Push critical resources
3. **Resource Hints**: Add more preconnect/prefetch hints
4. **Image CDN**: Use CDN for image optimization
5. **Bundle Analysis**: Regular bundle size monitoring
6. **Performance Budget**: Set and enforce performance budgets

### Monitoring

Consider implementing:
- Real User Monitoring (RUM)
- Synthetic monitoring
- Performance regression testing
- Bundle size tracking in CI/CD

## Resources

- [Web Vitals](https://web.dev/vitals/)
- [Vite Performance](https://vitejs.dev/guide/performance.html)
- [React Performance](https://react.dev/learn/render-and-commit)
- [Image Optimization](https://web.dev/fast/#optimize-your-images)
- [Code Splitting](https://web.dev/code-splitting-suspense/)
