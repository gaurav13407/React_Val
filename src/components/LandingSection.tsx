import { useEffect, useRef } from 'react';

function LandingSection() {
  const introTextRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = (e: Event) => {
      const container = e.target as HTMLElement;
      const scroll = container.scrollLeft || 0;
      
      if (introTextRef.current) {
        // Fade out: opacity decreases as user scrolls
        const opacity = Math.max(0, 1 - scroll / 300);
        
        // Move up and scale slightly
        const translateY = -scroll * 0.3;
        const scale = Math.max(0.8, 1 - scroll / 2000);
        
        // Add blur effect for cinematic quality
        const blur = scroll / 80;
        
        // Use inline styles with !important to override Tailwind
        introTextRef.current.style.cssText = `
          opacity: ${opacity} !important;
          transform: translateY(${translateY}px) scale(${scale}) !important;
          filter: blur(${blur}px) !important;
        `;
      }
    };

    // Find the parent scroll container
    const findScrollContainer = () => {
      let parent = introTextRef.current?.parentElement;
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

      <div ref={introTextRef} className="text-center px-8 max-w-2xl" style={{ transition: 'transform 0.2s linear, opacity 0.2s linear, filter 0.2s linear' }}>
        <div className="text-5xl sm:text-6xl font-light text-white leading-relaxed" style={{ animation: 'reveal 0.8s ease-out forwards' }}>
          <p>Hi 👋</p>
          <p className="mt-4">Thanks for visiting this tiny page.</p>
        </div>

        <div className="text-3xl sm:text-4xl font-light text-white/90 mt-8 leading-relaxed" style={{ animation: 'reveal 0.8s ease-out forwards', animationDelay: '0.8s' }}>
          <p>It might not be perfect…</p>
          <p className="mt-2">but I hope you enjoy exploring it. 🌸</p>
        </div>

        <div className="text-lg text-white/70 mt-12" style={{ animation: 'reveal 0.8s ease-out forwards', animationDelay: '1.6s' }}>
          <p className="animate-pulse">Scroll → to begin</p>
        </div>
      </div>

      {/* Subtle bottom accent */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-1 h-8 bg-gradient-to-b from-purple-300 to-transparent rounded-full opacity-40"></div>
      </div>
    </section>
  );
}

export default LandingSection;
