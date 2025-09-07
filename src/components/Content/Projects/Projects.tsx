import {
  SiExpress,
  SiJavascript,
  SiNextdotjs,
  SiPrisma,
  SiReact,
  SiSass,
  SiSwagger,
  SiTypescript,
} from '@icons-pack/react-simple-icons';
import {
  ExpressOriginal,
  JavascriptOriginal,
  NextjsOriginal,
  PrismaOriginal,
  ReactOriginal,
  SassOriginal,
  SwaggerOriginal,
  TypescriptOriginal,
} from 'devicons-react';

export default function Projects() {
  return (
    <div id="projects" className="lg:min-h-screen">
      <h3 className="pt-20 mb-10 text-cyan-400 border-b-2 border-b-stone-500 w-fit mx-auto">
        Projets
      </h3>
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <article className="border-2 border-stone-500 rounded-lg">
          <h4 className="bg-cyan-400 py-2 rounded-t-md text-center text-stone-800 font-bold">
            Jiu-jitsu brésilien - Montgeron
          </h4>
          <p className="p-4 text-sm text-justify">
            J&apos;ai proposé à mon club de sport de développer un nouveau site
            web plus moderne et avec un espace membre afin de pouvoir gérer plus
            facilement les inscriptions et le suivi des paiements des membres.
            <br />
            Le site se compose d&apos;un front en{' '}
            <a
              href="#hard-skills"
              className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
            >
              NextJs
            </a>{' '}
            et d&apos;une API{' '}
            <a
              href="#hard-skills"
              className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
            >
              Express
            </a>{' '}
            en{' '}
            <a
              href="#hard-skills"
              className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
            >
              Typescript
            </a>{' '}
            avec{' '}
            <a
              href="#hard-skills"
              className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
            >
              Prisma
            </a>{' '}
            comme ORM.
            <br />
            Afin de garantir une sécurité idéale, j&apos;ai opté pour les
            cookies httpOnly.
          </p>
          <p>
            <a
              href="https://jiu-jitsu-bresilien-montgeron.vercel.app/"
              className="block w-2/3 lg:w-1/2 mx-auto text-center px-2 mb-4 rounded-lg border-2 border-stone-800 text-cyan-400 hover:bg-cyan-400 hover:text-stone-800 transition-all duration-500"
            >
              Visiter le site
            </a>
          </p>
          <aside className="border-t-2 flex justify-around py-2">
            <p className="group">
              <SiNextdotjs className="group-hover:hidden" size={40} />
              <NextjsOriginal className="hidden group-hover:block" size={40} />
            </p>
            <p className="group">
              <SiExpress className="group-hover:hidden" size={40} />
              <ExpressOriginal className="hidden group-hover:block" size={40} />
            </p>
            <p className="group">
              <SiTypescript className="group-hover:hidden" size={40} />
              <TypescriptOriginal
                className="hidden group-hover:block"
                size={40}
              />
            </p>
            <p className="group">
              <SiPrisma className="group-hover:hidden" size={40} />
              <PrismaOriginal className="hidden group-hover:block" size={40} />
            </p>
          </aside>
        </article>
        <article className="border-2 border-stone-500 rounded-lg">
          <h4 className="bg-cyan-400 py-2 rounded-t-md text-center text-stone-800 font-bold">
            Classements des pays du monde
          </h4>
          <p className="p-4 text-sm text-justify">
            J&apos;ai trouvé cet exercice sur le site devchallenges.io. Le but
            de l&apos;exercice était d&apos;intégrer la maquette proposée et de
            récupérer les données depuis l&apos;API restcountries.com. Ce projet
            m&apos;a permis d&apos;appréhender de manière plus concrète la
            consommation d&apos;API avec{' '}
            <a
              href="#hard-skills"
              className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
            >
              React
            </a>
            .
          </p>
          <p>
            <a
              href="https://gray-walk.surge.sh/"
              className="block w-2/3 lg:w-1/2 mx-auto text-center px-2 mb-4 rounded-lg border-2 border-stone-800 text-cyan-400 hover:bg-cyan-400 hover:text-stone-800 transition-all duration-500"
            >
              Visiter le site
            </a>
          </p>
          <aside className="border-t-2 flex justify-around py-2">
            <p className="group">
              <SiReact className="group-hover:hidden" size={40} />
              <ReactOriginal className="hidden group-hover:block" size={40} />
            </p>
            <p className="group">
              <SiTypescript className="group-hover:hidden" size={40} />
              <TypescriptOriginal
                className="hidden group-hover:block"
                size={40}
              />
            </p>
            <p className="group">
              <SiSass className="group-hover:hidden" size={40} />
              <SassOriginal className="hidden group-hover:block" size={40} />
            </p>
          </aside>
        </article>
        <article className="border-2 border-stone-500 rounded-lg">
          <h4 className="bg-cyan-400 py-2 rounded-t-md text-center text-stone-800 font-bold">
            API REST
          </h4>
          <p className="p-4 text-sm text-justify">
            Ce projet était à l&apos;origine un test technique cependant, il
            démontre bien ma logique de développement. L&apos;API a été déployé
            sur onrender.com, elle est visible{' '}
            <a
              href="https://test-back-qualiextra.onrender.com/"
              className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
            >
              ici
            </a>
            . L&apos;API dispose d&apos;un readme pour le déploiement et
            d&apos;un{' '}
            <a
              href="https://test-back-qualiextra.onrender.com/"
              className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
            >
              swagger
            </a>{' '}
            pour la documentation.
            <a
              href="https://gray-walk.surge.sh/"
              className="block w-2/3 lg:w-1/2 mx-auto text-center px-2 mb-4 rounded-lg border-2 border-stone-800 text-cyan-400 hover:bg-cyan-400 hover:text-stone-800 transition-all duration-500"
            >
              Voir le repository
            </a>
          </p>
          <aside className="border-t-2 flex justify-around py-2">
            <p className="group">
              <SiExpress className="group-hover:hidden" size={40} />
              <ExpressOriginal className="hidden group-hover:block" size={40} />
            </p>
            <p className="group">
              <SiJavascript className="group-hover:hidden" size={40} />
              <JavascriptOriginal
                className="hidden group-hover:block"
                size={40}
              />
            </p>
            <p className="group">
              <SiSwagger className="group-hover:hidden" size={40} />
              <SwaggerOriginal className="hidden group-hover:block" size={40} />
            </p>
          </aside>
        </article>
      </section>
    </div>
  );
}
