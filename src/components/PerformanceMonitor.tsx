import { useEffect, useState } from 'react';

const PerformanceMonitor = () => {
  const [metrics, setMetrics] = useState({
    loadTime: 0,
    renderTime: 0,
    imageCount: 0
  });

  useEffect(() => {
    // Monitor page load performance
    const startTime = performance.now();
    
    // Count images
    const imageCount = document.querySelectorAll('img').length;
    
    // Monitor render time
    const renderTime = performance.now() - startTime;
    
    // Get navigation timing
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    const loadTime = navigation ? navigation.loadEventEnd - navigation.loadEventStart : 0;
    
    setMetrics({
      loadTime: Math.round(loadTime),
      renderTime: Math.round(renderTime),
      imageCount
    });
  }, []);

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 bg-black/80 text-white text-xs p-2 rounded-lg z-50">
      <div>Load: {metrics.loadTime}ms</div>
      <div>Render: {metrics.renderTime}ms</div>
      <div>Images: {metrics.imageCount}</div>
    </div>
  );
};

export default PerformanceMonitor;
