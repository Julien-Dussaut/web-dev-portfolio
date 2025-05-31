import About from './About/About';
import Footer from './Footer/Footer';
import HardSkills from './HardSkills/HardSkills';
import Projects from './Projects/Projects';
import SoftSkills from './SoftSkills/SoftSkills';

export default function Content() {
  return (
    <main className="relative text-slate-50 w-full lg:w-full mx-auto pt-20 px-10 lg:pr-10">
      <About />
      <HardSkills />
      <SoftSkills />
      <Projects />
      <Footer />
    </main>
  );
}
