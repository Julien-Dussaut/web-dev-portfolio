import {
  DoctrineOriginal,
  ExpressOriginal,
  JavascriptOriginal,
  JsonOriginal,
  NextjsOriginal,
  PhpOriginal,
  PrismaOriginal,
  ReactOriginal,
  SwaggerOriginal,
  SymfonyOriginal,
  TailwindcssOriginal,
} from 'devicons-react';
import { Clock, ThermometerSnowflake } from 'lucide-react';
import { useEffect, useState } from 'react';
import BlackBelt from '../../../../public/images/black-belt.png';
import Portfolio from '../../../../public/images/portfolio.png';

function useResponsiveSize() {
  const [size, setSize] = useState(60);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setSize(60);
      // else if (window.innerWidth < 1024) setSize(60);
      else setSize(40);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}

export default function Projects() {
  const iconSize = useResponsiveSize();
  return (
    <section
      id="projets"
      className="min-h-screen bg-gray-100 pt-10 pb-10 max-w-screen px-4"
    >
      <h2
        id="about"
        className="bg-gradient-to-r from-blue-900 to-blue-500 text-transparent bg-clip-text text-center text-5xl lg:text-7xl font-bold font-poppins"
      >
        Projets
      </h2>
      <div className="w-24 mx-auto h-1 bg-gradient-to-r from-blue-900 to-blue-500 mt-6 mb-3" />
      <section className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6 mt-36">
        <article className="w-full md:w-4/6 lg:w-4/6 mx-auto bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group flex flex-col">
          <aside className="h-48 bg-gradient-to-br from-blue-900 to-blue-500 flex items-center justify-center text-4xl relative overflow-hidden">
            {/* <Dumbbell size="100" className="text-red-500" /> */}
            <img src={Portfolio} alt="Balise de code html dans une fenêtre" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          </aside>
          <aside className="p-6">
            <h3 className="text-lg lg:text-2xl xl:text-3xl font-semibold text-gray-900 mb-3">
              Ce portfolio
            </h3>
            <p className="text-gray-600 text-md lg:text-lg my-6 leading-relaxed flex-1">
              Ma première réalisation aboutie à 100% afin d&apos;avoir une
              présence en ligne.
            </p>

            <div className="flex flex-wrap gap-2 mb-4 justify-around">
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-lg font-medium border border-blue-500 shadow-md shadow-black">
                <ReactOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <TailwindcssOriginal size={iconSize} />
              </span>
              {/* <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500">
                <PrismaOriginal size="50" />
              </span> */}
            </div>
            <div className="flex gap-4">
              <a
                href="https://jiu-jitsu-bresilien-montgeron.vercel.app/"
                className="text-blue-900 font-medium text-md lg:text-lg hover:text-blue-500 transition-colors flex items-center gap-1 cursor-default"
              >
                Vous y êtes !
              </a>
            </div>
          </aside>
        </article>
        <article className="w-full md:w-4/6 lg:w-4/6 mx-auto bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group flex flex-col">
          <aside className="h-48 bg-gradient-to-br from-blue-900 to-blue-500 flex items-center justify-center text-4xl relative overflow-hidden">
            {/* <Dumbbell size="100" className="text-red-500" /> */}
            <img src={BlackBelt} alt="Ceinture noire de Jiu-Jitsu brésilien" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          </aside>
          <aside className="p-6">
            <h3 className="text-lg lg:text-2xl xl:text-3xl font-semibold text-gray-900 mb-3">
              Club de Jiu-Jitsu brésilien
            </h3>
            <p className="text-gray-600 text-md lg:text-lg my-6 leading-relaxed flex-1">
              Application web pour l&apos;inscription et le suivi des dossiers
              d&apos;un club de sport.
            </p>

            <div className="flex flex-wrap gap-2 mb-4 justify-around">
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-lg font-medium border border-blue-500 shadow-md shadow-black">
                <NextjsOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <ExpressOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <PrismaOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <TailwindcssOriginal size={iconSize} />
              </span>
            </div>
            <div className="flex gap-4">
              <a
                href="https://jiu-jitsu-bresilien-montgeron.vercel.app/"
                className="text-blue-900 font-medium text-md lg:text-lg hover:text-blue-500 transition-colors flex items-center gap-1"
              >
                Voir le projet
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </aside>
        </article>
        <article className="w-full md:w-4/6 lg:w-4/6 mx-auto bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group flex flex-col">
          <aside className="h-48 bg-gradient-to-br from-blue-900 to-blue-500 flex items-center justify-center text-4xl relative overflow-hidden">
            {/* <Dumbbell size="100" className="text-red-500" /> */}
            <JsonOriginal size="100" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          </aside>
          <aside className="p-6">
            <h3 className="text-lg lg:text-2xl xl:text-3xl font-semibold text-gray-900 mb-3">
              API REST de gestion d&apos;utilisateur
            </h3>
            <p className="text-gray-600 text-md lg:text-lg my-6 leading-relaxed flex-1">
              API réalisée dans le cadre d&apos;un test technique pour un stage
              de développeur backend
            </p>

            <div className="flex flex-wrap gap-2 mb-4 justify-around">
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-lg font-medium border border-blue-500 shadow-md shadow-black">
                <ExpressOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <JavascriptOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <SwaggerOriginal size={iconSize} />
              </span>
            </div>
            <div className="flex gap-4">
              <a
                href="https://github.com/Julien-Dussaut/test-back-qualiextra"
                className="text-blue-900 font-medium text-md lg:text-lg hover:text-blue-500 transition-colors flex items-center gap-1"
              >
                Voir le code source
                <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span>
              </a>
            </div>
          </aside>
        </article>
        <article className="w-full md:w-4/6 lg:w-4/6 mx-auto bg-white rounded-lg overflow-hidden border border-gray-200 shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group flex flex-col">
          <aside className="h-48 bg-gradient-to-br from-blue-900 to-blue-500 flex items-center justify-center text-4xl relative overflow-hidden">
            <ThermometerSnowflake size="100" className="text-blue-300" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
          </aside>
          <aside className="p-6">
            <h3 className="text-lg lg:text-2xl xl:text-3xl font-semibold text-gray-900 mb-3">
              Frigest
            </h3>
            <p className="text-gray-600 text-md lg:text-lg my-6 leading-relaxed flex-1">
              Saas de gestion (clients, facturation, interventions) à
              destination des frigoristes
            </p>

            <div className="flex flex-wrap gap-2 mb-4 justify-around">
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-lg font-medium border border-blue-500 shadow-md shadow-black">
                <SymfonyOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <DoctrineOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <PhpOriginal size={iconSize} />
              </span>
              <span className="bg-gradient-to-br from-blue-500 to-blue-700 px-6 py-1 rounded-full text-xs font-medium border border-blue-500 shadow-md shadow-black">
                <TailwindcssOriginal size={iconSize} />
              </span>
            </div>
            <div className="flex gap-4">
              <p className="text-blue-900 font-medium text-md lg:text-lg hover:text-blue-500 transition-colors flex items-center gap-1 cursor-default">
                En cours de développement <Clock />
                {/* <span className="group-hover:translate-x-1 transition-transform">
                  →
                </span> */}
              </p>
            </div>
          </aside>
        </article>
      </section>
    </section>
    // <div id="projects" className="lg:min-h-screen">
    //   <h3 className="pt-20 mb-10 text-cyan-400 border-b-2 border-b-stone-500 w-fit mx-auto">
    //     Projets
    //   </h3>
    //   <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
    //     <article className="border-2 border-stone-500 rounded-lg">
    //       <h4 className="bg-cyan-400 py-2 rounded-t-md text-center text-stone-800 font-bold">
    //         Jiu-jitsu brésilien - Montgeron
    //       </h4>
    //       <p className="p-4 text-sm text-justify">
    //         J&apos;ai proposé à mon club de sport de développer un nouveau site
    //         web plus moderne et avec un espace membre afin de pouvoir gérer plus
    //         facilement les inscriptions et le suivi des paiements des membres.
    //         <br />
    //         Le site se compose d&apos;un front en{' '}
    //         <a
    //           href="#hard-skills"
    //           className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
    //         >
    //           NextJs
    //         </a>{' '}
    //         et d&apos;une API{' '}
    //         <a
    //           href="#hard-skills"
    //           className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
    //         >
    //           Express
    //         </a>{' '}
    //         en{' '}
    //         <a
    //           href="#hard-skills"
    //           className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
    //         >
    //           Typescript
    //         </a>{' '}
    //         avec{' '}
    //         <a
    //           href="#hard-skills"
    //           className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
    //         >
    //           Prisma
    //         </a>{' '}
    //         comme ORM.
    //         <br />
    //         Afin de garantir une sécurité idéale, j&apos;ai opté pour les
    //         cookies httpOnly.
    //       </p>
    //       <p>
    //         <a
    //           href="https://jiu-jitsu-bresilien-montgeron.vercel.app/"
    //           className="block w-2/3 lg:w-1/2 mx-auto text-center px-2 mb-4 rounded-lg border-2 border-stone-800 text-cyan-400 hover:bg-cyan-400 hover:text-stone-800 transition-all duration-500"
    //         >
    //           Visiter le site
    //         </a>
    //       </p>
    //       <aside className="border-t-2 flex justify-around py-2">
    //         <p className="group">
    //           <SiNextdotjs className="group-hover:hidden" size={40} />
    //           <NextjsOriginal className="hidden group-hover:block" size={40} />
    //         </p>
    //         <p className="group">
    //           <SiExpress className="group-hover:hidden" size={40} />
    //           <ExpressOriginal className="hidden group-hover:block" size={40} />
    //         </p>
    //         <p className="group">
    //           <SiTypescript className="group-hover:hidden" size={40} />
    //           <TypescriptOriginal
    //             className="hidden group-hover:block"
    //             size={40}
    //           />
    //         </p>
    //         <p className="group">
    //           <SiPrisma className="group-hover:hidden" size={40} />
    //           <PrismaOriginal className="hidden group-hover:block" size={40} />
    //         </p>
    //       </aside>
    //     </article>
    //     <article className="border-2 border-stone-500 rounded-lg">
    //       <h4 className="bg-cyan-400 py-2 rounded-t-md text-center text-stone-800 font-bold">
    //         Classements des pays du monde
    //       </h4>
    //       <p className="p-4 text-sm text-justify">
    //         J&apos;ai trouvé cet exercice sur le site devchallenges.io. Le but
    //         de l&apos;exercice était d&apos;intégrer la maquette proposée et de
    //         récupérer les données depuis l&apos;API restcountries.com. Ce projet
    //         m&apos;a permis d&apos;appréhender de manière plus concrète la
    //         consommation d&apos;API avec{' '}
    //         <a
    //           href="#hard-skills"
    //           className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
    //         >
    //           React
    //         </a>
    //         .
    //       </p>
    //       <p>
    //         <a
    //           href="https://gray-walk.surge.sh/"
    //           className="block w-2/3 lg:w-1/2 mx-auto text-center px-2 mb-4 rounded-lg border-2 border-stone-800 text-cyan-400 hover:bg-cyan-400 hover:text-stone-800 transition-all duration-500"
    //         >
    //           Visiter le site
    //         </a>
    //       </p>
    //       <aside className="border-t-2 flex justify-around py-2">
    //         <p className="group">
    //           <SiReact className="group-hover:hidden" size={40} />
    //           <ReactOriginal className="hidden group-hover:block" size={40} />
    //         </p>
    //         <p className="group">
    //           <SiTypescript className="group-hover:hidden" size={40} />
    //           <TypescriptOriginal
    //             className="hidden group-hover:block"
    //             size={40}
    //           />
    //         </p>
    //         <p className="group">
    //           <SiSass className="group-hover:hidden" size={40} />
    //           <SassOriginal className="hidden group-hover:block" size={40} />
    //         </p>
    //       </aside>
    //     </article>
    //     <article className="border-2 border-stone-500 rounded-lg">
    //       <h4 className="bg-cyan-400 py-2 rounded-t-md text-center text-stone-800 font-bold">
    //         API REST
    //       </h4>
    //       <p className="p-4 text-sm text-justify">
    //         Ce projet était à l&apos;origine un test technique cependant, il
    //         démontre bien ma logique de développement. L&apos;API a été déployé
    //         sur onrender.com, elle est visible{' '}
    //         <a
    //           href="https://test-back-qualiextra.onrender.com/"
    //           className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
    //         >
    //           ici
    //         </a>
    //         . L&apos;API dispose d&apos;un readme pour le déploiement et
    //         d&apos;un{' '}
    //         <a
    //           href="https://test-back-qualiextra.onrender.com/"
    //           className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
    //         >
    //           swagger
    //         </a>{' '}
    //         pour la documentation.
    //         <a
    //           href="https://gray-walk.surge.sh/"
    //           className="block w-2/3 lg:w-1/2 mx-auto text-center px-2 mb-4 rounded-lg border-2 border-stone-800 text-cyan-400 hover:bg-cyan-400 hover:text-stone-800 transition-all duration-500"
    //         >
    //           Voir le repository
    //         </a>
    //       </p>
    //       <aside className="border-t-2 flex justify-around py-2">
    //         <p className="group">
    //           <SiExpress className="group-hover:hidden" size={40} />
    //           <ExpressOriginal className="hidden group-hover:block" size={40} />
    //         </p>
    //         <p className="group">
    //           <SiJavascript className="group-hover:hidden" size={40} />
    //           <JavascriptOriginal
    //             className="hidden group-hover:block"
    //             size={40}
    //           />
    //         </p>
    //         <p className="group">
    //           <SiSwagger className="group-hover:hidden" size={40} />
    //           <SwaggerOriginal className="hidden group-hover:block" size={40} />
    //         </p>
    //       </aside>
    //     </article>
    //   </section>
    // </div>
  );
}
