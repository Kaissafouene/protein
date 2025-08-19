import { useEffect, useState } from 'react';

interface PerformanceMetrics {
  fcp: number | null;
  lcp: number | null;
  fid: number | null;
  cls: number | null;
  ttfb: number | null;
}

export const usePerformanceMetrics = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fcp: null,
    lcp: null,
    fid: null,
    cls: null,
    ttfb: null,
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && 'PerformanceObserver' in window) {
      // First Contentful Paint
      const fcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        if (entries.length > 0) {
          const firstEntry = entries[0];
          setMetrics((prev) => ({ ...prev, fcp: firstEntry.startTime }));
        }
      });
      
      fcpObserver.observe({ entryTypes: ['paint'] });

      // Largest Contentful Paint
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        if (entries.length > 0) {
          const lastEntry = entries[entries.length - 1];
          setMetrics((prev) => ({ ...prev, lcp: lastEntry.startTime }));
        }
      });
      
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // First Input Delay
      const fidObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        if (entries.length > 0) {
          const firstEntry = entries[0];
          setMetrics((prev) => ({ ...prev, fid: firstEntry.processingStart - firstEntry.startTime }));
        }
      });
      
      fidObserver.observe({ entryTypes: ['first-input'] });

      // Cumulative Layout Shift
      const clsObserver = new PerformanceObserver((entryList) => {
        let clsValue = 0;
        for (const entry of entryList.getEntries()) {
          if (!entry.hadRecentInput) {
            clsValue += (entry as any).value;
          }
        }
        setMetrics((prev) => ({ ...prev, cls: clsValue }));
      });
      
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      // Time to First Byte
      const ttfbObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        if (entries.length > 0) {
          const firstEntry = entries[0];
          setMetrics((prev) => ({ ...prev, ttfb: firstEntry.responseStart }));
        }
      });
      
      ttfbObserver.observe({ entryTypes: ['navigation'] });

      // Cleanup
      return () => {
        fcpObserver.disconnect();
        lcpObserver.disconnect();
        fidObserver.disconnect();
        clsObserver.disconnect();
        ttfbObserver.disconnect();
      };
    }
  }, []);

  return metrics;
};

export const isGoodPerformance = (metrics: PerformanceMetrics) => {
  const thresholds = {
    fcp: 1800, // Good if under 1.8s
    lcp: 2500, // Good if under 2.5s
    fid: 100,  // Good if under 100ms
    cls: 0.1,  // Good if under 0.1
    ttfb: 600, // Good if under 600ms
  };

  return {
    fcp: metrics.fcp !== null && metrics.fcp < thresholds.fcp,
    lcp: metrics.lcp !== null && metrics.lcp < thresholds.lcp,
    fid: metrics.fid !== null && metrics.fid < thresholds.fid,
    cls: metrics.cls !== null && metrics.cls < thresholds.cls,
    ttfb: metrics.ttfb !== null && metrics.ttfb < thresholds.ttfb,
  };
};
