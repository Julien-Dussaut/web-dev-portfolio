import {
  SiBootstrap,
  SiCss3,
  SiDoctrine,
  SiExpress,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiPhp,
  SiPrisma,
  SiReact,
  SiSymfony,
  SiTailwindcss,
  SiTypescript,
} from '@icons-pack/react-simple-icons';
import {
  BootstrapOriginal,
  Css3Original,
  DoctrineOriginal,
  ExpressOriginal,
  Html5Original,
  JavascriptOriginal,
  LaravelOriginal,
  MysqlOriginalWordmark,
  PhpOriginal,
  PrismaOriginal,
  ReactOriginal,
  SymfonyOriginal,
  TailwindcssOriginal,
  TypescriptOriginal,
} from 'devicons-react';

// Type pour définir la structure d'une compétence
interface Skill {
  id: string;
  name: string;
  category: 'frontend' | 'backend' | 'database';
  description: string;
  simpleIcon: React.ComponentType<{
    size?: string | number;
    className?: string;
  }>;
  deviconIcon: React.ComponentType<{
    size?: string | number;
    className?: string;
  }>;
  isMain?: boolean; // Pour identifier les compétences principales
}

// Tableau des compétences
export const skills: Skill[] = [
  {
    id: 'html5',
    name: 'HTML5',
    category: 'frontend',
    description:
      'HTML5 va bien au-delà du simple balisage. Je crée des structures sémantiques et accessibles, en exploitant les dernières fonctionnalités pour offrir des expériences utilisateur riches et interactives.',
    simpleIcon: SiHtml5,
    deviconIcon: Html5Original,
    isMain: true,
  },
  {
    id: 'css3',
    name: 'CSS3',
    category: 'frontend',
    description:
      "En CSS, je maîtrise Flexbox et Grid pour créer des mises en page fluides et responsives. J'aime particulièrement ajouter des animations subtiles qui rendent les interfaces vivantes et engageantes.",
    simpleIcon: SiCss3,
    deviconIcon: Css3Original,
    isMain: true,
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    description:
      'JavaScript est mon outil pour créer des expériences interactives côté client. Je maîtrise ses concepts modernes comme les promesses et async/await pour développer des fonctionnalités fluides et performantes.',
    simpleIcon: SiJavascript,
    deviconIcon: JavascriptOriginal,
    isMain: true,
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    description:
      "TypeScript ajoute la sécurité du typage à JavaScript, ce qui me permet de développer des applications plus robustes. J'apprécie particulièrement son aide à la détection d'erreurs et son excellent support IDE.",
    simpleIcon: SiTypescript,
    deviconIcon: TypescriptOriginal,
    isMain: true,
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    description:
      "React me permet de construire des interfaces utilisateur modernes et dynamiques. J'exploite son système de composants réutilisables et sa gestion d'état pour créer des applications performantes et maintenables.",
    simpleIcon: SiReact,
    deviconIcon: ReactOriginal,
    isMain: true,
  },
  {
    id: 'tailwindcss',
    name: 'Tailwind CSS',
    category: 'frontend',
    description:
      "Avec Tailwind, j'ai adopté une approche utility-first du CSS qui révolutionne ma façon de créer des interfaces. Cette méthode me permet d'être ultra-efficace dans la conception de designs uniques et responsives.",
    simpleIcon: SiTailwindcss,
    deviconIcon: TailwindcssOriginal,
    isMain: true,
  },
  {
    id: 'bootstrap',
    name: 'Bootstrap',
    category: 'frontend',
    description:
      'Bootstrap fait partie de ma boîte à outils pour accélérer le développement front-end. Je sais tirer parti de ses composants tout en les personnalisant pour créer des interfaces uniques qui se démarquent.',
    simpleIcon: SiBootstrap,
    deviconIcon: BootstrapOriginal,
  },
  {
    id: 'php',
    name: 'PHP',
    category: 'backend',
    description:
      'PHP moderne est au cœur de mes développements back-end. Je tire parti de ses dernières évolutions pour créer des APIs performantes et sécurisées, en appliquant les meilleures pratiques du développement.',
    simpleIcon: SiPhp,
    deviconIcon: PhpOriginal,
    isMain: true,
  },
  {
    id: 'symfony',
    name: 'Symfony',
    category: 'backend',
    description:
      "Symfony est mon framework PHP de référence pour construire des applications robustes. J'exploite sa puissance architecturale et ses nombreux composants pour développer des solutions maintenables et évolutives.",
    simpleIcon: SiSymfony,
    deviconIcon: SymfonyOriginal,
    isMain: true,
  },
  {
    id: 'laravel',
    name: 'Laravel',
    category: 'backend',
    description:
      "Laravel me séduit par son élégance et sa philosophie developer-friendly qui accélère considérablement le développement web. J'apprécie particulièrement son écosystème riche avec Eloquent ORM et ses outils intégrés qui me permettent de créer des applications robustes rapidement.",
    simpleIcon: SiLaravel,
    deviconIcon: LaravelOriginal,
    isMain: true,
  },
  {
    id: 'express',
    name: 'Express.js',
    category: 'backend',
    description:
      "Express.js me permet de créer des serveurs Node.js rapides et légers. J'apprécie sa simplicité et sa flexibilité pour développer des APIs RESTful et des applications web performantes côté serveur.",
    simpleIcon: SiExpress,
    deviconIcon: ExpressOriginal,
  },
  {
    id: 'mysql',
    name: 'MySQL',
    category: 'database',
    description:
      "MySQL me sert à concevoir des bases de données performantes et optimisées. Je sais structurer des schémas complexes et optimiser des requêtes pour maintenir d'excellentes performances même avec de gros volumes.",
    simpleIcon: SiMysql,
    deviconIcon: MysqlOriginalWordmark,
    isMain: true,
  },
  {
    id: 'doctrine',
    name: 'Doctrine',
    category: 'database',
    description:
      'Avec Doctrine, je gère les données de mes applications Symfony de manière élégante et efficace. Cet ORM me permet de me concentrer sur la logique métier tout en gardant un contrôle optimal sur les performances.',
    simpleIcon: SiDoctrine,
    deviconIcon: DoctrineOriginal,
  },
  {
    id: 'prisma',
    name: 'Prisma',
    category: 'database',
    description:
      "Prisma modernise ma façon de travailler avec les bases de données en Node.js. Son système de types automatique et ses migrations facilitent grandement le développement d'applications robustes et type-safe.",
    simpleIcon: SiPrisma,
    deviconIcon: PrismaOriginal,
  },
];

// Fonction utilitaire pour obtenir la couleur de fond selon la catégorie
export const getCategoryBgClass = (category: Skill['category']): string => {
  switch (category) {
    case 'frontend':
      return 'bg-blue-600';
    case 'backend':
      return 'bg-emerald-600';
    case 'database':
      return 'bg-amber-600';
    default:
      return 'bg-gray-600';
  }
};

// Composant HardSkills refactorisé
export default function HardSkills() {
  return (
    <section id="hard-skills" className="lg:min-h-screen">
      <h3 className="pt-20 pb-2 text-cyan-400 border-b-2 border-b-stone-500 w-fit mx-auto">
        Compétences techniques
      </h3>
      <section className="pt-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {skills.map((skill) => {
          const SimpleIcon = skill.simpleIcon;
          const DeviconIcon = skill.deviconIcon;

          return (
            <article
              key={skill.id}
              className={`
                group p-6 text-sm rounded-xl transition-all duration-300 ease-in-out 
                hover:transform hover:-translate-y-1 hover:shadow-md hover:shadow-slate-400

              `}
            >
              <h4
                className={`
                flex justify-center p-4 mb-2 w-fit mx-auto rounded-t-lg 
                transition-transform duration-200 ${getCategoryBgClass(
                  skill.category
                )}
              `}
              >
                <SimpleIcon className="group-hover:hidden" size={40} />
                <DeviconIcon className="hidden group-hover:block" size={40} />
              </h4>
              <p
                className={`
                text-left ${
                  skill.isMain ? 'text-gray-300 font-semibold' : 'text-gray-300'
                }
              `}
              >
                {skill.description}
              </p>
            </article>
          );
        })}
      </section>
    </section>
  );
}
