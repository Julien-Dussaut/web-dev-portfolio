import { useEffect, useState } from 'react';
import Contact from '../Contact/Contact';
import About from '../Content/About/About';
import Projects from '../Content/Projects/Projects';
import Hero from '../Hero/Hero';
import Navbar from '../navbar/Navbar';
import ProgressBar from '../ProgressBar/ProgressBar';
import './App.scss';

function App() {
  const [widthProgressBar, setWidthProgressBar] = useState(0);
  useEffect(() => {
    window.addEventListener('scroll', () => {
      const totalHeightScrollable = document.documentElement.scrollHeight;
      const totalVisibleHeight = document.documentElement.clientHeight;
      const { scrollTop } = document.documentElement;
      setWidthProgressBar(
        (scrollTop / (totalHeightScrollable - totalVisibleHeight)) * 100
      );
    });
    const navLinks =
      document.querySelectorAll<HTMLAnchorElement>('header nav a');
    console.log(navLinks);
    const sections = document.querySelectorAll<HTMLElement>('#app > section');

    const visibleSections: Record<string, number> = {};

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.target.id) return;

          // On stocke le ratio de visibilité pour chaque section
          visibleSections[entry.target.id] = entry.intersectionRatio;
        });

        // Trouver la section avec le ratio le plus élevé
        const mostVisibleId = Object.entries(visibleSections).reduce(
          (max, [id, ratio]) => (ratio > max.ratio ? { id, ratio } : max),
          { id: '', ratio: 0 }
        ).id;

        if (mostVisibleId) {
          // Reset
          navLinks.forEach((link) =>
            link.classList.remove('bg-blue-500/30', 'text-blue-500')
          );

          // Active le lien correspondant
          const activeLink = Array.from(navLinks).find(
            (link) => link.hash === `#${mostVisibleId}`
          );

          if (activeLink) {
            activeLink.classList.add('bg-blue-500/30', 'text-blue-500');
          }
        }
      },
      { threshold: Array.from({ length: 11 }, (_, i) => i / 10) } // 0.0,0.1,...1.0
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div
      id="app"
      className="App bg-gray-100 min-h-screen max-w-screen scroll-smooth"
    >
      <ProgressBar width={widthProgressBar - 0.1} />
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      {/* <Skills /> */}
      {/* <SideBar activeSection={activeSection} />
      <Content />
      <ScrollUp />
      <Scroll /> */}
    </div>
  );
}

export default App;
