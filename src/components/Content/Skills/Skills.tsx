import {
  Css3Original,
  DoctrineOriginal,
  ExpressOriginal,
  Html5Original,
  JavascriptOriginal,
  MysqlOriginal,
  NextjsOriginal,
  PhpOriginal,
  PrismaOriginal,
  ReactOriginal,
  SymfonyOriginal,
  TailwindcssOriginal,
  TypescriptOriginal,
} from 'devicons-react';
import { UserCircle2 } from 'lucide-react';

export default function Skills() {
  const skillsCircles = [
    {
      radius: 120,
      skills: [
        { Component: Html5Original, id: 'html', name: 'HTML5' },
        { Component: Css3Original, id: 'css', name: 'CSS3' },
        { Component: PhpOriginal, id: 'php', name: 'PHP' },
        { Component: JavascriptOriginal, id: 'js', name: 'JavaScript' },
        { Component: TailwindcssOriginal, id: 'tailwind', name: 'Tailwind' },
      ],
    },
    {
      radius: 200,
      skills: [
        { Component: MysqlOriginal, id: 'mysql', name: 'MySQL' },
        { Component: TypescriptOriginal, id: 'ts', name: 'TypeScript' },
        { Component: ReactOriginal, id: 'react', name: 'React' },
      ],
    },
    {
      radius: 280,
      skills: [
        { Component: ExpressOriginal, id: 'express', name: 'Express' },
        { Component: NextjsOriginal, id: 'next', name: 'Next.js' },
        { Component: SymfonyOriginal, id: 'symfony', name: 'Symfony' },
        { Component: DoctrineOriginal, id: 'doctrine', name: 'Doctrine' },
        { Component: PrismaOriginal, id: 'prisma', name: 'Prisma' },
      ],
    },
  ];
  return (
    <section id="stack" className="max-w-screen min-h-screen bg-gray-100 pt-10">
      <h1 className="text-5xl lg:text-7xl mb-14 font-bold font-poppins w-full text-center -translate-y-6 bg-gradient-to-r from-blue-900 to-blue-500 text-transparent bg-clip-text">
        Stack
      </h1>
      <article
        id="skills-container"
        className="relative max-w-screen max-h-screen pt-96"
      >
        <aside
          id="avatar"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col "
        >
          <UserCircle2 size="100" />
          <h2>Julien Dussaut</h2>
        </aside>

        <div className="absolute w-[17vw] h-[17vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-blue-500 rounded-full shadow-md shadow-blue-500/50 animate-pulse" />
        <div className="absolute w-[27vw] h-[27vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-blue-700 rounded-full shadow-md shadow-blue-700/50 animate-pulse" />
        <div className="absolute w-[37vw] h-[37vw] top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-blue-900 rounded-full shadow-md shadow-blue-900/50 animate-pulse" />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 translate-x-[5.5vw] -translate-y-[3vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <Html5Original id="html" size="40" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -translate-x-[2.5vw] -translate-y-[10.5vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <JavascriptOriginal id="js" size="40" className="rounded-xl" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -translate-x-[10.5vw] -translate-y-[3vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <Css3Original id="css" size="40" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -translate-x-[2.5vw] translate-y-[5.6vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <TailwindcssOriginal id="tailwind" size="40" />
        </div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -translate-x-[13vw] translate-y-[6vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <TypescriptOriginal id="ts" size="40" className="rounded-xl" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 translate-x-[8vw] translate-y-[6vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <ReactOriginal id="react" size="40" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -translate-x-[13.5vw] -translate-y-[9vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <PhpOriginal id="php" size="40" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 translate-x-[8.7vw] -translate-y-[9vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <MysqlOriginal id="mysql" size="40" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -translate-x-[15vw] -translate-y-[15.6vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <SymfonyOriginal id="symfony" size="40" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 translate-x-[10vw] -translate-y-[15.6vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <DoctrineOriginal id="doctrine" size="40" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 translate-x-[15.7vw] translate-y-[2vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <ExpressOriginal id="express" size="40" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -translate-x-[20.3vw] translate-y-[2vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <PrismaOriginal id="prisma" size="40" />
        </div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -translate-x-[2.5vw] translate-y-[16vw] border-2 border-blue-700 bg-gray-100 p-3 rounded-full shadow-lg shadow-black/50">
          <NextjsOriginal id="next" size="40" />
        </div>
      </article>
    </section>
  );
}
