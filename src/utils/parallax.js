'use client';

// Parallax utility for smooth scrolling effects
export class ParallaxController {
  constructor() {
    this.elements = [];
    this.isScrolling = false;
    this.lastScrollTop = 0;
    this.init();
  }

  init() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', this.handleScroll.bind(this), { passive: true });
      window.addEventListener('resize', this.handleResize.bind(this));
      this.update();
    }
  }

  addElement(element, speed = 0.5, direction = 'vertical') {
    if (element) {
      this.elements.push({
        element,
        speed,
        direction,
        originalPosition: this.getElementPosition(element)
      });
    }
  }

  removeElement(element) {
    this.elements = this.elements.filter(item => item.element !== element);
  }

  getElementPosition(element) {
    const rect = element.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      left: rect.left + window.scrollX
    };
  }

  handleScroll() {
    if (!this.isScrolling) {
      requestAnimationFrame(this.update.bind(this));
      this.isScrolling = true;
    }
  }

  handleResize() {
    // Recalculate positions on resize
    this.elements.forEach(item => {
      item.originalPosition = this.getElementPosition(item.element);
    });
  }

  update() {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
    const windowHeight = window.innerHeight;
    const scrollDirection = scrollTop > this.lastScrollTop ? 'down' : 'up';

    this.elements.forEach(item => {
      const { element, speed, direction, originalPosition } = item;
      const elementRect = element.getBoundingClientRect();
      
      // Check if element is in viewport
      const isInViewport = (
        elementRect.top < windowHeight &&
        elementRect.bottom > 0
      );

      if (isInViewport) {
        let translateX = 0;
        let translateY = 0;

        if (direction === 'vertical' || direction === 'both') {
          const scrollDistance = scrollTop - originalPosition.top + windowHeight;
          translateY = scrollDistance * speed;
        }

        if (direction === 'horizontal' || direction === 'both') {
          const scrollDistance = scrollLeft - originalPosition.left;
          translateX = scrollDistance * speed;
        }

        // Apply transform
        element.style.transform = `translate3d(${translateX}px, ${translateY}px, 0)`;
      }
    });

    this.lastScrollTop = scrollTop;
    this.isScrolling = false;
  }

  destroy() {
    if (typeof window !== 'undefined') {
      window.removeEventListener('scroll', this.handleScroll);
      window.removeEventListener('resize', this.handleResize);
    }
    this.elements = [];
  }
}

// React hook for parallax effects
export const useParallax = (ref, speed = 0.5, direction = 'vertical') => {
  if (typeof window !== 'undefined') {
    const { useEffect } = require('react');
    
    useEffect(() => {
      if (!ref.current) return;

      const controller = new ParallaxController();
      controller.addElement(ref.current, speed, direction);

      return () => {
        controller.destroy();
      };
    }, [ref, speed, direction]);
  }
};

// Smooth scroll to element
export const smoothScrollTo = (elementId, offset = 0, duration = 800) => {
  const element = document.getElementById(elementId);
  if (!element) return;

  const targetPosition = element.offsetTop - offset;
  const startPosition = window.pageYOffset;
  const distance = targetPosition - startPosition;
  let startTime = null;

  const easeInOutQuart = (t) => {
    return t < 0.5 ? 8 * t * t * t * t : 1 - 8 * (--t) * t * t * t;
  };

  const animation = (currentTime) => {
    if (startTime === null) startTime = currentTime;
    const timeElapsed = currentTime - startTime;
    const progress = Math.min(timeElapsed / duration, 1);
    const ease = easeInOutQuart(progress);

    window.scrollTo(0, startPosition + distance * ease);

    if (timeElapsed < duration) {
      requestAnimationFrame(animation);
    }
  };

  requestAnimationFrame(animation);
};

// Scroll-triggered animations
export class ScrollTrigger {
  constructor() {
    this.observers = [];
    this.init();
  }

  init() {
    if (typeof window !== 'undefined') {
      // Intersection Observer for fade-in animations
      this.fadeInObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible');
            }
          });
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px'
        }
      );

      // Observe all elements with fade-in-on-scroll class
      const fadeElements = document.querySelectorAll('.fade-in-on-scroll');
      fadeElements.forEach(el => this.fadeInObserver.observe(el));
    }
  }

  observe(element, callback, options = {}) {
    if (typeof window !== 'undefined') {
      const observer = new IntersectionObserver(callback, {
        threshold: 0.1,
        rootMargin: '0px',
        ...options
      });

      observer.observe(element);
      this.observers.push(observer);
      return observer;
    }
  }

  destroy() {
    this.observers.forEach(observer => observer.disconnect());
    this.observers = [];
    if (this.fadeInObserver) {
      this.fadeInObserver.disconnect();
    }
  }
}

// Initialize scroll trigger globally
let scrollTrigger = null;
if (typeof window !== 'undefined') {
  scrollTrigger = new ScrollTrigger();
}

export { scrollTrigger };

// Mouse parallax effect
export const useMouseParallax = (ref, intensity = 0.05) => {
  if (typeof window !== 'undefined') {
    const { useEffect } = require('react');
    
    useEffect(() => {
      if (!ref.current) return;

      const element = ref.current;
      
      const handleMouseMove = (e) => {
        const rect = element.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * intensity;
        const y = (e.clientY - rect.top - rect.height / 2) * intensity;
        
        element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      };

      const handleMouseLeave = () => {
        element.style.transform = 'translate3d(0, 0, 0)';
      };

      element.addEventListener('mousemove', handleMouseMove);
      element.addEventListener('mouseleave', handleMouseLeave);

      return () => {
        element.removeEventListener('mousemove', handleMouseMove);
        element.removeEventListener('mouseleave', handleMouseLeave);
      };
    }, [ref, intensity]);
  }
};

// Lazy loading with intersection observer
export const useLazyLoad = (ref, callback) => {
  if (typeof window !== 'undefined') {
    const { useEffect } = require('react');
    
    useEffect(() => {
      if (!ref.current) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              callback();
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(ref.current);

      return () => observer.disconnect();
    }, [ref, callback]);
  }
};