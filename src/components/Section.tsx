import { useEffect, useRef } from 'react';

interface SectionProps {
  title: string;
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
}

function Section({ title, gradientFrom, gradientVia, gradientTo }: SectionProps) {
  const titleRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const container = e.target as HTMLElement;
      const scroll = container.scrollLeft || 0;
      
      if (titleRef.current) {
        // Calculate section position
        const sectionWidth = window.innerWidth;
        
        // Find which section we're in by looking at scrollLeft
        const sectionIndex = Math.round(scroll / sectionWidth);
        const currentScroll = scroll - (sectionIndex * sectionWidth);
        
        // Fade out: opacity decreases as user scrolls within section
        const opacity = Math.max(0, 1 - Math.abs(currentScroll) / 300);
        
        // Move up and scale
        const translateY = -Math.abs(currentScroll) * 0.3;
        const scale = Math.max(0.8, 1 - Math.abs(currentScroll) / 2000);
        
        // Add blur effect
        const blur = Math.abs(currentScroll) / 80;
        
        // Apply styles with !important to override Tailwind
        titleRef.current.style.cssText = `
          opacity: ${opacity} !important;
          transform: translateY(${translateY}px) scale(${scale}) !important;
          filter: blur(${blur}px) !important;
        `;
      }
    };

    // Find the parent scroll container
    const findScrollContainer = () => {
      let parent = containerRef.current?.parentElement;
      while (parent) {
        if (parent.scrollHeight > parent.clientHeight || parent.scrollWidth > parent.clientWidth) {
          return parent;
        }
        parent = parent.parentElement;
      }
      return null;
    };

    const scrollContainer = findScrollContainer();
    
    if (scrollContainer) {
      scrollContainer.addEventListener('scroll', handleScroll);
      return () => scrollContainer.removeEventListener('scroll', handleScroll);
    }
  }, []);

  return (
    <section ref={containerRef} className="flex-shrink-0 w-screen h-screen flex items-center justify-center relative overflow-hidden">
      {/* Floating decorative elements */}
      <div className="absolute top-10 left-10 w-12 h-12 rounded-full bg-purple-300 opacity-30 animate-float"></div>
      <div className="absolute top-20 right-20 w-8 h-8 rounded-full bg-indigo-300 opacity-25 animate-float" style={{ animationDelay: '0.5s' }}></div>
      <div className="absolute bottom-20 left-1/4 w-16 h-16 rounded-full bg-violet-300 opacity-20 animate-float" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/3 right-1/4 w-6 h-6 rounded-full bg-purple-400 opacity-20 animate-float" style={{ animationDelay: '1.5s' }}></div>

      <div ref={titleRef} className="text-center px-8 max-w-2xl" style={{ transition: 'transform 0.2s linear, opacity 0.2s linear, filter 0.2s linear' }}>
        <h1 className="text-6xl font-bold text-white animate-fade-in">{title}</h1>
      </div>

      {/* Subtle bottom accent */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-1 h-8 bg-gradient-to-b from-purple-300 to-transparent rounded-full opacity-40"></div>
      </div>
    </section>
  );
}

export default Section;
