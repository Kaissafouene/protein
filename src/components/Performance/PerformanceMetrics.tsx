import React from 'react';
import { usePerformanceMetrics, isGoodPerformance } from '@/hooks/usePerformanceMetrics';

interface MetricDisplayProps {
  label: string;
  value: number | null;
  unit: string;
  isGood: boolean;
}

const MetricDisplay: React.FC<MetricDisplayProps> = ({ label, value, unit, isGood }) => (
  <div className={`metric-item ${isGood ? 'text-green-600' : 'text-red-600'}`}>
    <span className="font-bold">{label}:</span>
    <span className="ml-2">
      {value !== null ? `${value.toFixed(2)}${unit}` : 'Measuring...'}
    </span>
  </div>
);

export const PerformanceMetrics: React.FC = () => {
  const metrics = usePerformanceMetrics();
  const performance = isGoodPerformance(metrics);

  return (
    <div className="performance-metrics bg-white p-4 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Performance Metrics</h2>
      <div className="grid gap-2">
        <MetricDisplay
          label="First Contentful Paint"
          value={metrics.fcp}
          unit="ms"
          isGood={performance.fcp}
        />
        <MetricDisplay
          label="Largest Contentful Paint"
          value={metrics.lcp}
          unit="ms"
          isGood={performance.lcp}
        />
        <MetricDisplay
          label="First Input Delay"
          value={metrics.fid}
          unit="ms"
          isGood={performance.fid}
        />
        <MetricDisplay
          label="Cumulative Layout Shift"
          value={metrics.cls}
          unit=""
          isGood={performance.cls}
        />
        <MetricDisplay
          label="Time to First Byte"
          value={metrics.ttfb}
          unit="ms"
          isGood={performance.ttfb}
        />
      </div>
    </div>
  );
};

export default PerformanceMetrics;
