import { useEffect, useRef, useCallback } from 'react';

interface AnimationOptions {
  duration?: number;
  easing?: string;
  delay?: number;
  fillMode?: 'forwards' | 'backwards' | 'both' | 'none';
  direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
}

const useAppleAnimations = () => {
  const animationRefs = useRef<Map<string, Animation>>(new Map());

  // Apple-style easing functions
  const easings = {
    easeOutCubic: 'cubic-bezier(0.33, 1, 0.68, 1)',
    easeInOutCubic: 'cubic-bezier(0.65, 0, 0.35, 1)',
    easeOutQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
    easeOutExpo: 'cubic-bezier(0.19, 1, 0.22, 1)',
    appleEase: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
  };

  // Create optimized keyframe animation
  const createAnimation = useCallback((
    element: Element,
    keyframes: Keyframe[],
    options: AnimationOptions = {}
  ) => {
    const {
      duration = 300,
      easing = easings.appleEase,
      delay = 0,
      fillMode = 'forwards',
      direction = 'normal'
    } = options;

    // Cancel existing animation if any
    const existingAnimation = animationRefs.current.get(element.id || 'default');
    if (existingAnimation) {
      existingAnimation.cancel();
    }

    const animation = element.animate(keyframes, {
      duration,
      easing,
      delay,
      fillMode,
      direction
    });

    if (element.id) {
      animationRefs.current.set(element.id, animation);
    }

    return animation;
  }, []);

  // Apple-style fade in animation
  const fadeIn = useCallback((
    element: Element,
    options: AnimationOptions = {}
  ) => {
    return createAnimation(element, [
      { opacity: 0, transform: 'translateY(20px)' },
      { opacity: 1, transform: 'translateY(0)' }
    ], {
      duration: 400,
      easing: easings.appleEase,
      ...options
    });
  }, [createAnimation]);

  // Apple-style scale animation
  const scaleIn = useCallback((
    element: Element,
    options: AnimationOptions = {}
  ) => {
    return createAnimation(element, [
      { opacity: 0, transform: 'scale(0.95)' },
      { opacity: 1, transform: 'scale(1)' }
    ], {
      duration: 300,
      easing: easings.easeOutCubic,
      ...options
    });
  }, [createAnimation]);

  // Apple-style slide animation
  const slideIn = useCallback((
    element: Element,
    direction: 'left' | 'right' | 'up' | 'down' = 'up',
    options: AnimationOptions = {}
  ) => {
    const transforms = {
      left: ['translateX(-30px)', 'translateX(0)'],
      right: ['translateX(30px)', 'translateX(0)'],
      up: ['translateY(30px)', 'translateY(0)'],
      down: ['translateY(-30px)', 'translateY(0)']
    };

    return createAnimation(element, [
      { opacity: 0, transform: transforms[direction][0] },
      { opacity: 1, transform: transforms[direction][1] }
    ], {
      duration: 350,
      easing: easings.appleEase,
      ...options
    });
  }, [createAnimation]);

  // Apple-style stagger animation for multiple elements
  const staggerAnimation = useCallback((
    elements: Element[],
    animationFn: (element: Element, options?: AnimationOptions) => Animation,
    staggerDelay = 50
  ) => {
    elements.forEach((element, index) => {
      setTimeout(() => {
        animationFn(element, { delay: 0 });
      }, index * staggerDelay);
    });
  }, []);

  // Optimized scroll-triggered animation
  const createScrollAnimation = useCallback((
    element: Element,
    keyframes: Keyframe[],
    options: AnimationOptions & { triggerPoint?: number } = {}
  ) => {
    const { triggerPoint = 0.1, ...animationOptions } = options;
    
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            createAnimation(entry.target, keyframes, animationOptions);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: triggerPoint }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [createAnimation]);

  // Cleanup animations on unmount
  useEffect(() => {
    return () => {
      animationRefs.current.forEach(animation => {
        animation.cancel();
      });
      animationRefs.current.clear();
    };
  }, []);

  return {
    createAnimation,
    fadeIn,
    scaleIn,
    slideIn,
    staggerAnimation,
    createScrollAnimation,
    easings
  };
};

export default useAppleAnimations;
