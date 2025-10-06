import { useState, useRef, useEffect } from 'react';

interface AppleImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  lazy?: boolean;
  onLoad?: () => void;
  onError?: () => void;
}

const AppleImage = ({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false,
  lazy = true,
  onLoad,
  onError
}: AppleImageProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(!lazy);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Apple-style intersection observer for lazy loading
  useEffect(() => {
    if (!lazy || isInView) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true);
            observer.disconnect();
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [lazy, isInView]);

  const handleLoad = () => {
    setIsLoaded(true);
    onLoad?.();
  };

  const handleError = () => {
    setHasError(true);
    onError?.();
  };

  // Apple-style loading placeholder
  const LoadingPlaceholder = () => (
    <div 
      className={`bg-gray-200 animate-pulse ${className}`}
      style={{ width, height }}
    >
      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 rounded-inherit" />
    </div>
  );

  // Apple-style error placeholder
  const ErrorPlaceholder = () => (
    <div 
      className={`bg-gray-100 flex items-center justify-center ${className}`}
      style={{ width, height }}
    >
      <div className="text-gray-400 text-sm">Image unavailable</div>
    </div>
  );

  if (hasError) {
    return <ErrorPlaceholder />;
  }

  return (
    <div ref={containerRef} className="relative">
      {!isLoaded && <LoadingPlaceholder />}
      {isInView && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          className={`${className} ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300`}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={handleLoad}
          onError={handleError}
          style={{
            imageRendering: 'crisp-edges',
            WebkitImageRendering: 'crisp-edges'
          }}
        />
      )}
    </div>
  );
};

export default AppleImage;
