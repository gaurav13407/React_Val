import './App.css';
import './index.css';
import { useRef, useEffect } from 'react';
import Section from './components/Section';
import LandingSection from './components/LandingSection';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      e.preventDefault();
      if (containerRef.current) {
        containerRef.current.scrollLeft += e.deltaY;
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => container.removeEventListener('wheel', handleWheel);
    }
  }, []);

  const sections = [
    { title: 'Section 1', gradientFrom: 'from-purple-900', gradientVia: 'via-indigo-900', gradientTo: 'to-violet-900' },
    { title: 'Section 2', gradientFrom: 'from-violet-900', gradientVia: 'via-purple-900', gradientTo: 'to-indigo-900' },
    { title: 'Section 3', gradientFrom: 'from-indigo-900', gradientVia: 'via-violet-900', gradientTo: 'to-purple-900' },
  ];

  return (
    <div ref={containerRef} className="flex h-screen overflow-x-auto overflow-y-hidden">
      <LandingSection />
      {sections.map((section, index) => (
        <Section
          key={index}
          title={section.title}
          gradientFrom={section.gradientFrom}
          gradientVia={section.gradientVia}
          gradientTo={section.gradientTo}
        />
      ))}
    </div>
  );
}

export default App;
