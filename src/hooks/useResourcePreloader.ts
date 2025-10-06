import { useEffect, useState } from 'react';

interface PreloadOptions {
  priority?: 'high' | 'low';
  type?: 'image' | 'script' | 'style';
}

const useResourcePreloader = () => {
  const [loadedResources, setLoadedResources] = useState<Set<string>>(new Set());
  const [loadingResources, setLoadingResources] = useState<Set<string>>(new Set());

  const preloadResource = (url: string, options: PreloadOptions = {}) => {
    if (loadedResources.has(url) || loadingResources.has(url)) {
      return Promise.resolve();
    }

    setLoadingResources(prev => new Set(prev).add(url));

    return new Promise<void>((resolve, reject) => {
      const { priority = 'low', type = 'image' } = options;
      
      if (type === 'image') {
        const img = new Image();
        img.onload = () => {
          setLoadedResources(prev => new Set(prev).add(url));
          setLoadingResources(prev => {
            const newSet = new Set(prev);
            newSet.delete(url);
            return newSet;
          });
          resolve();
        };
        img.onerror = () => {
          setLoadingResources(prev => {
            const newSet = new Set(prev);
            newSet.delete(url);
            return newSet;
          });
          reject(new Error(`Failed to load image: ${url}`));
        };
        img.src = url;
      } else {
        // For other resource types, create a link element
        const link = document.createElement('link');
        link.rel = 'preload';
        link.href = url;
        link.as = type;
        if (priority === 'high') {
          link.setAttribute('fetchpriority', 'high');
        }
        
        link.onload = () => {
          setLoadedResources(prev => new Set(prev).add(url));
          setLoadingResources(prev => {
            const newSet = new Set(prev);
            newSet.delete(url);
            return newSet;
          });
          resolve();
        };
        link.onerror = () => {
          setLoadingResources(prev => {
            const newSet = new Set(prev);
            newSet.delete(url);
            return newSet;
          });
          reject(new Error(`Failed to preload resource: ${url}`));
        };
        
        document.head.appendChild(link);
      }
    });
  };

  const preloadCriticalImages = async () => {
    const criticalImages = [
      '/images/herobar/iPhone 17 Pro.jpg',
      '/images/herobar/Iphone Air1.jpg',
      '/images/herobar/Apple Watch.jpg',
      '/logo1.png'
    ];

    const promises = criticalImages.map(url => 
      preloadResource(url, { priority: 'high', type: 'image' })
    );

    try {
      await Promise.all(promises);
    } catch (error) {
      console.warn('Some critical images failed to preload:', error);
    }
  };

  const preloadLazyImages = async (imageUrls: string[]) => {
    const promises = imageUrls.map(url => 
      preloadResource(url, { priority: 'low', type: 'image' })
    );

    try {
      await Promise.all(promises);
    } catch (error) {
      console.warn('Some lazy images failed to preload:', error);
    }
  };

  return {
    preloadResource,
    preloadCriticalImages,
    preloadLazyImages,
    loadedResources,
    loadingResources
  };
};

export default useResourcePreloader;
