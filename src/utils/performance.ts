/**
 * Performance monitoring utilities
 */

/**
 * Report Web Vitals metrics using Performance Observer API
 */
export const reportWebVitals = (onPerfEntry?: (metric: any) => void) => {
  if (!onPerfEntry || typeof onPerfEntry !== 'function') return;
  if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;

  try {
    // Observe Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      onPerfEntry({
        name: 'LCP',
        value: lastEntry.startTime,
        rating: lastEntry.startTime < 2500 ? 'good' : lastEntry.startTime < 4000 ? 'needs-improvement' : 'poor',
      });
    });
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

    // Observe First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry: any) => {
        onPerfEntry({
          name: 'FID',
          value: entry.processingStart - entry.startTime,
          rating: entry.processingStart - entry.startTime < 100 ? 'good' : entry.processingStart - entry.startTime < 300 ? 'needs-improvement' : 'poor',
        });
      });
    });
    fidObserver.observe({ entryTypes: ['first-input'] });

    // Observe Cumulative Layout Shift (CLS)
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry: any) => {
        if (!entry.hadRecentInput) {
          clsValue += entry.value;
        }
      });
      onPerfEntry({
        name: 'CLS',
        value: clsValue,
        rating: clsValue < 0.1 ? 'good' : clsValue < 0.25 ? 'needs-improvement' : 'poor',
      });
    });
    clsObserver.observe({ entryTypes: ['layout-shift'] });
  } catch (error) {
    console.warn('Performance Observer not fully supported', error);
  }
};

/**
 * Log performance metrics to console in development
 */
export const logPerformanceMetrics = () => {
  if (typeof window === 'undefined' || !window.performance) return;

  // Log navigation timing
  const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
  if (navigation) {
    console.group('⚡ Performance Metrics');
    console.log('DNS Lookup:', `${(navigation.domainLookupEnd - navigation.domainLookupStart).toFixed(2)}ms`);
    console.log('TCP Connection:', `${(navigation.connectEnd - navigation.connectStart).toFixed(2)}ms`);
    console.log('Request Time:', `${(navigation.responseStart - navigation.requestStart).toFixed(2)}ms`);
    console.log('Response Time:', `${(navigation.responseEnd - navigation.responseStart).toFixed(2)}ms`);
    console.log('DOM Interactive:', `${(navigation.domInteractive - navigation.fetchStart).toFixed(2)}ms`);
    console.log('DOM Complete:', `${(navigation.domComplete - navigation.fetchStart).toFixed(2)}ms`);
    console.log('Load Complete:', `${(navigation.loadEventEnd - navigation.loadEventStart).toFixed(2)}ms`);
    console.log('Total Load Time:', `${(navigation.loadEventEnd - navigation.fetchStart).toFixed(2)}ms`);
    console.groupEnd();
  }
};

/**
 * Measure component render time
 */
export const measureRenderTime = (componentName: string, callback: () => void) => {
  const startTime = performance.now();
  callback();
  const endTime = performance.now();
  console.log(`🎨 ${componentName} render time: ${(endTime - startTime).toFixed(2)}ms`);
};

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Get connection speed information
 */
export const getConnectionSpeed = (): string => {
  if (typeof navigator === 'undefined' || !('connection' in navigator)) {
    return 'unknown';
  }
  
  const connection = (navigator as any).connection;
  return connection?.effectiveType || 'unknown';
};

/**
 * Check if device is low-end based on hardware concurrency
 */
export const isLowEndDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  return navigator.hardwareConcurrency ? navigator.hardwareConcurrency <= 4 : false;
};
