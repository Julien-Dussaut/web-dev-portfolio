import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuDisplayed, setMenuDisplayed] = useState(false);
  const classesLink =
    'rounded-lg py-2 px-4 transition-all duration-300 text-center font-bold text-md md:text-2xl text-black hover:text-blue-500 hover:bg-blue-500/30';
  window.onscroll = function (e) {
    if (window.scrollY > 0) {
      setScrolled(true);
    }
  };
  const displayMenu = () => {
    setMenuDisplayed(!menuDisplayed);
  };
  return (
    <>
      {/* <div className="h-2 bg-blue-500" /> */}
      <header
        className={`sticky top-0 max-w-screen h-28 bg-gray-100 border-b-2 border-b-gray-400 z-20 ${
          scrolled ? 'shadow-lg' : ''
        }`}
      >
        <nav className="h-full flex justify-around items-center px-6">
          <h1 className="text-2xl md:text-3xl bg-gradient-to-r from-blue-900 to-blue-500 text-transparent bg-clip-text font-bold">
            Portfolio - Julien Dussaut
          </h1>
          <Menu
            className="absolute top-4 right-2 lg:hidden text-blue-700"
            onClick={displayMenu}
          />

          <aside
            className={`absolute top-2 left-0 w-full flex h-28 justify-around items-center gap-4 bg-gray-100 border-b-2 border-b-gray-400 lg:border-b-0 transition-transform duration-500 ease-in-out ${
              menuDisplayed ? 'translate-y-0' : '-translate-y-80'
            } lg:static lg:flex-row lg:w-1/2 lg:justify-between lg:items-center lg:translate-y-0`}
          >
            <a href="#accueil" id="accueilLink" className={classesLink}>
              Accueil
            </a>
            <a href="#a-propos" id="a-proposLink" className={classesLink}>
              À propos
            </a>
            <a href="#projets" id="projetsLink" className={classesLink}>
              Projets
            </a>
            <a href="#contact" id="stackLink" className={classesLink}>
              Contact
            </a>
            <X
              className="absolute top-2 right-2 lg:hidden text-blue-700"
              onClick={displayMenu}
            />
          </aside>
        </nav>
      </header>
    </>
  );
}
