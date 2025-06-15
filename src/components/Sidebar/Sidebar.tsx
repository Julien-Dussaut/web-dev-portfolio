interface SideBarProps {
  activeSection: string;
}

export default function SideBar({ activeSection }: SideBarProps) {
  return (
    <div className="lg:max-h-screen h-full text-gray-50 flex flex-col justify-between lg:sticky lg:top-0 w-full lg:w-2/3 mx-auto pl-10 lg:pl-0 mt-10 lg:mt-0 lg:pt-20">
      <header className="h-4/6 flex flex-col justify-between lg:h-1/6">
        <h1 className="text-5xl font-bold py-4 border-b-4 border-b-cyan-600 w-fit">
          Julien Dussaut
        </h1>
        <h2 className="text-2xl font-semibold py-4">Développeur fullstack</h2>
        <p className="text-cyan-400 py-4">
          Développeur de site web complet, responsive et performant.
        </p>
      </header>
      <nav className="hidden lg:block">
        <ul>
          <li
            className={`w-fit relative cursor-pointer py-2 pl-8 transition-all duration-300 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-4 before:h-0.5 before:bg-stone-50 before:transition-all before:duration-300 ${
              activeSection === 'about'
                ? 'text-cyan-400 font-bold pl-12 before:w-8'
                : 'hover:text-cyan-400 hover:pl-12 hover:before:w-8'
            }`}
          >
            <a href="#about">À propos</a>
          </li>
          <li
            className={`w-fit relative cursor-pointer py-2 pl-8 transition-all duration-300 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-4 before:h-0.5 before:bg-stone-50 before:transition-all before:duration-300 ${
              activeSection === 'hard-skills'
                ? 'text-cyan-400 font-bold pl-12 before:w-8'
                : 'hover:text-cyan-400 hover:pl-12 hover:before:w-8'
            }`}
          >
            <a href="#hard-skills">Compétences techniques</a>
          </li>
          <li
            className={`w-fit relative cursor-pointer py-2 pl-8 transition-all duration-300 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-4 before:h-0.5 before:bg-stone-50 before:transition-all before:duration-300 ${
              activeSection === 'soft-skills'
                ? 'text-cyan-400 font-bold pl-12 before:w-8'
                : 'hover:text-cyan-400 hover:pl-12 hover:before:w-8'
            }`}
          >
            <a href="#soft-skills">Compétences transversales</a>
          </li>
          <li
            className={`w-fit relative cursor-pointer py-2 pl-8 transition-all duration-300 before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-4 before:h-0.5 before:bg-stone-50 before:transition-all before:duration-300 ${
              activeSection === 'projects'
                ? 'text-cyan-400 font-bold pl-12 before:w-8'
                : 'hover:text-cyan-400 hover:pl-12 hover:before:w-8'
            }`}
          >
            <a href="#projects">Projets</a>
          </li>
        </ul>
      </nav>
      <nav className="flex justify-between w-2/6 lg:mb-10">
        <a
          href="https://github.com/Julien-Dussaut"
          className="hover:bg-cyan-300 hover:text-slate-800 p-1 rounded-lg transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-github-icon lucide-github"
          >
            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
            <path d="M9 18c-4.51 2-5-2-7-2" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/julien-dussaut/"
          className="hover:bg-cyan-300 hover:text-slate-800 p-1 rounded-lg transition-all duration-300"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-linkedin-icon lucide-linkedin"
          >
            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
            <rect width="4" height="12" x="2" y="9" />
            <circle cx="4" cy="4" r="2" />
          </svg>
        </a>
        <a
          href="./../../../files/Julien dussaut.pdf"
          className="hover:bg-cyan-300 hover:text-slate-800 p-1 rounded-lg transition-all duration-300"
          download
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-file-user-icon lucide-file-user"
          >
            <path d="M14 2v4a2 2 0 0 0 2 2h4" />
            <path d="M15 18a3 3 0 1 0-6 0" />
            <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z" />
            <circle cx="12" cy="13" r="2" />
          </svg>
        </a>
        <a
          href="./../../../files/Lettre-de-recommandation-Julien-Dussaut.pdf"
          className="hover:bg-cyan-300 hover:text-slate-800 p-1 rounded-lg transition-all duration-300"
          download
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-star-icon lucide-star"
          >
            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" />
          </svg>
        </a>
        <a
          href="./../../../files/julien-dussaut.vcf"
          className="hover:bg-cyan-300 hover:text-slate-800 p-1 rounded-lg transition-all duration-300"
          download
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="lucide lucide-contact-round-icon lucide-contact-round"
          >
            <path d="M16 2v2" />
            <path d="M17.915 22a6 6 0 0 0-12 0" />
            <path d="M8 2v2" />
            <circle cx="12" cy="12" r="4" />
            <rect x="3" y="4" width="18" height="18" rx="2" />
          </svg>
        </a>
      </nav>
    </div>
  );
}
