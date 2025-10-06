import { useEffect, useRef, useCallback } from 'react';

interface ScrollOptions {
  threshold?: number;
  rootMargin?: string;
  enableSmoothScroll?: boolean;
}

const useAppleScroll = (options: ScrollOptions = {}) => {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -10% 0px',
    enableSmoothScroll = true
  } = options;

  const observerRef = useRef<IntersectionObserver | null>(null);
  const elementsRef = useRef<Map<Element, () => void>>(new Map());

  // Apple-style smooth scroll behavior
  useEffect(() => {
    if (!enableSmoothScroll) return;

    const style = document.createElement('style');
    style.textContent = `
      html {
        scroll-behavior: smooth;
        scroll-padding-top: 0px;
      }
      
      /* Apple-style scroll momentum */
      * {
        -webkit-overflow-scrolling: touch;
      }
      
      /* Optimize scroll performance */
      .scroll-container {
        will-change: transform;
        transform: translateZ(0);
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, [enableSmoothScroll]);

  // Create intersection observer for lazy loading
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const callback = elementsRef.current.get(entry.target);
            if (callback) {
              callback();
              // Remove after first trigger for performance
              elementsRef.current.delete(entry.target);
              observerRef.current?.unobserve(entry.target);
            }
          }
        });
      },
      {
        threshold,
        rootMargin
      }
    );

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, [threshold, rootMargin]);

  const observeElement = useCallback((element: Element, callback: () => void) => {
    if (observerRef.current && element) {
      elementsRef.current.set(element, callback);
      observerRef.current.observe(element);
    }
  }, []);

  const unobserveElement = useCallback((element: Element) => {
    if (observerRef.current && element) {
      observerRef.current.unobserve(element);
      elementsRef.current.delete(element);
    }
  }, []);

  // Apple-style scroll to element with momentum
  const scrollToElement = useCallback((element: Element, offset = 0) => {
    if (!element) return;

    const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
    const targetPosition = elementTop - offset;

    // Use smooth scroll if supported, otherwise fallback
    if ('scrollBehavior' in document.documentElement.style) {
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    } else {
      // Fallback for older browsers
      let startPosition = window.pageYOffset;
      const distance = targetPosition - startPosition;
      const duration = Math.min(Math.abs(distance) / 2, 1000); // Max 1 second
      let startTime: number | null = null;

      const animation = (currentTime: number) => {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // Apple-style easing
        const ease = 1 - Math.pow(1 - progress, 3);
        window.scrollTo(0, startPosition + distance * ease);
        
        if (progress < 1) {
          requestAnimationFrame(animation);
        }
      };

      requestAnimationFrame(animation);
    }
  }, []);

  return {
    observeElement,
    unobserveElement,
    scrollToElement
  };
};

export default useAppleScroll;
