import { useEffect, useRef, useState } from 'react';
import Content from '../Content/Content';
import Scroll from '../Scroll/Scroll';
import ScrollUp from '../Scroll/ScrollUp';
import SideBar from '../Sidebar/Sidebar';
import './App.scss';

function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState<string>('about');
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: globalThis.MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  useEffect(() => {
    const sectionIds = ['about', 'hard-skills', 'soft-skills', 'projects'];
    const sections = sectionIds.map((id) => document.getElementById(id));
    if (observerRef.current) {
      observerRef.current.disconnect();
    }
    observerRef.current = new window.IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          // Prend la section la plus proche du haut
          const topMost = visible.reduce((prev, curr) => {
            return prev.boundingClientRect.top < curr.boundingClientRect.top
              ? prev
              : curr;
          });
          setActiveSection(topMost.target.id);
        }
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.3, // 30% visible
      }
    );
    sections.forEach((section) => {
      if (section && observerRef.current) observerRef.current.observe(section);
    });
    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, []);

  return (
    <div className="App bg-stone-800 min-h-screen grid grid-cols-1 lg:grid-cols-2 font-caslon scroll-smooth">
      <div
        className="fixed pointer-events-none z-10 w-96 h-96 rounded-full opacity-30 blur-3xl transition-all duration-75 ease-out"
        style={{
          left: mousePosition.x - 192, // 192px = w-96/2
          top: mousePosition.y - 192,
          background:
            'radial-gradient(circle, rgba(103, 232, 249, 0.6) 0%, rgba(103, 232, 249, 0.3) 40%, transparent 70%)',
        }}
      />
      <SideBar activeSection={activeSection} />
      <Content />
      <ScrollUp />
      <Scroll />
    </div>
  );
}

export default App;
