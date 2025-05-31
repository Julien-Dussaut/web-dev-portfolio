import { CircleArrowUp } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function ScrollUp() {
  const [isVisible, setIsVisible] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);

  // Liste des sections dans l'ordre d'apparition
  const sections = [
    'about',
    'hard-skills',
    'soft-skills',
    'projects',
    'footer',
  ];

  useEffect(
    () => {
      const handleScroll = () => {
        const scrollTop =
          window.pageYOffset || document.documentElement.scrollTop;
        const windowHeight = window.innerHeight;

        // Vérifie si l'utilisateur a scrollé depuis le haut (avec une marge de 100px)
        const hasScrolledFromTop = scrollTop > 100;
        setIsVisible(hasScrolledFromTop);

        // Détermine la section actuelle
        let current = 0;
        sections.forEach((sectionId, index) => {
          const element = document.getElementById(sectionId);
          if (element) {
            const rect = element.getBoundingClientRect();
            // Si la section est visible (son top est au-dessus du milieu de l'écran)
            if (rect.top <= windowHeight / 2) {
              current = index;
            }
          }
        });
        setCurrentSection(current);
      };

      handleScroll();
      window.addEventListener('scroll', handleScroll);
      window.addEventListener('resize', handleScroll);

      return () => {
        window.removeEventListener('scroll', handleScroll);
        window.removeEventListener('resize', handleScroll);
      };
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const scrollToPreviousSection = () => {
    const previousSectionIndex = currentSection - 1;

    if (previousSectionIndex >= 0) {
      const previousSectionId = sections[previousSectionIndex];
      const element = document.getElementById(previousSectionId);

      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={scrollToPreviousSection}
      className="text-cyan-300 hover:text-cyan-100 fixed top-16 right-5 transform translate-x-1/2 lg:right-1/2 lg:translate-x-1/2 animate-bounce duration-700 transition-colors cursor-pointer hover:outline-none hover:ring-2 hover:ring-cyan-400 hover:ring-opacity-50 rounded-full p-1"
      aria-label="Aller à la section précédente"
    >
      <CircleArrowUp size={40} />
    </button>
  );
}
