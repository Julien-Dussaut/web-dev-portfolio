import {
  GithubOriginalWordmark,
  LinkedinOriginalWordmark,
} from 'devicons-react';
import {
  BookUser,
  FileUser,
  LetterText,
  Mail,
  MapPin,
  Smartphone,
} from 'lucide-react';
import { useEffect, useState } from 'react';

function useResponsiveSize() {
  const [size, setSize] = useState(60);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setSize(40);
      // else if (window.innerWidth < 1024) setSize(60);
      else setSize(60);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

export default function Contact() {
  const iconSize = useResponsiveSize();
  return (
    <section
      id="contact"
      className="min-h-fit bg-slate-200 pt-10 pb-10 max-w-screen px-4 mb-10"
    >
      <h2
        id="contact"
        className="bg-gradient-to-r from-blue-900 to-blue-500 text-transparent bg-clip-text text-center text-5xl lg:text-7xl font-bold font-poppins"
      >
        Contact
      </h2>
      <div className="w-24 mx-auto h-1 bg-gradient-to-r from-blue-900 to-blue-500 mt-6 mb-3" />
      <section className="w-full md:w-2/3 mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 justify-items-center mt-16">
        <aside className="w-1/2 md:w-fit flex text-md lg:text-lg items-center">
          <Mail />
          &nbsp; <p>dussautj@gmail.com</p>
        </aside>
        <aside className="w-1/2 md:w-fit flex text-md lg:text-lg items-center">
          <Smartphone />
          &nbsp; <p>+33 6 09 87 42 63</p>
        </aside>
        <aside className="w-1/2 md:w-fit flex text-md lg:text-lg items-center">
          <MapPin />
          &nbsp; <p>Montgeron, France</p>
        </aside>
      </section>
      <section className="w-full md:w-2/3 mx-auto grid grid-cols-1 md:grid-cols-5 gap-6 justify-items-center mt-16">
        <aside className="bg-gradient-to-r from-slate-200 to-slate-300 p-6 flex justify-center items-center rounded-full border-4 border-blue-500 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
          <a href="https://github.com/Julien-Dussaut">
            <GithubOriginalWordmark size={iconSize} />
          </a>
        </aside>
        <aside className="bg-gradient-to-r from-slate-200 to-slate-300 p-6 flex justify-center items-center rounded-full border-4 border-blue-500 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
          <a href="https://www.linkedin.com/in/julien-dussaut/">
            <LinkedinOriginalWordmark size={iconSize} />
          </a>
        </aside>
        <aside className="bg-gradient-to-r from-slate-200 to-slate-300 p-6 flex justify-center items-center rounded-full border-4 border-blue-500 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
          <a href="/files/Julien dussaut.pdf" target="_blank">
            <FileUser size={iconSize} />
          </a>
        </aside>
        <aside className="bg-gradient-to-r from-slate-200 to-slate-300 p-6 flex justify-center items-center rounded-full border-4 border-blue-500 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
          <a
            href="/files/Lettre-de-recommandation-Julien-Dussaut.pdf"
            target="_blank"
          >
            <LetterText size={iconSize} />
          </a>
        </aside>
        <aside className="bg-gradient-to-r from-slate-200 to-slate-300 p-6 flex justify-center items-center rounded-full border-4 border-blue-500 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
          <a href="/files/julien-dussaut.vcf" download>
            <BookUser size={iconSize} />
          </a>
        </aside>
      </section>
    </section>
  );
}
