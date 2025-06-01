import {
  Calendar,
  Handshake,
  Lightbulb,
  MessageCircle,
  Search,
  Shuffle,
  User,
  Users,
  Zap,
} from 'lucide-react';

// Type pour définir la structure d'une compétence comportementale
interface SoftSkill {
  id: string;
  name: string;
  category: 'leadership' | 'collaboration' | 'personal';
  description: string;
  icon: React.ComponentType<{ size?: string | number; className?: string }>;
  isMain?: boolean; // Pour identifier les compétences principales
}

// Tableau des compétences comportementales
export const softSkills: SoftSkill[] = [
  // Compétences de leadership - les plus importantes
  {
    id: 'dynamisme',
    name: 'Dynamisme',
    category: 'leadership',
    description:
      "Mon énergie naturelle me pousse à prendre des initiatives et à insuffler une dynamique positive dans mes projets. J'aime relever les défis avec enthousiasme et maintenir un rythme soutenu pour atteindre les objectifs fixés de manière proactive.",
    icon: Zap,
    isMain: true,
  },
  {
    id: 'resolution-probleme',
    name: 'Résolution de problème',
    category: 'leadership',
    description:
      "Face aux obstacles techniques ou fonctionnels, j'adopte une approche méthodique pour identifier les causes et élaborer des solutions créatives. Cette capacité d'analyse me permet de transformer les contraintes en opportunités d'innovation et d'amélioration.",
    icon: Lightbulb,
    isMain: true,
  },
  {
    id: 'organisation',
    name: 'Organisation',
    category: 'leadership',
    description:
      'Je structure mes projets en planifiant rigoureusement les étapes et en priorisant les tâches selon leur importance. Cette méthode me permet de respecter les délais tout en maintenant une qualité constante dans mes livrables et mes processus de développement.',
    icon: Calendar,
    isMain: true,
  },
  {
    id: 'esprit-analyse',
    name: "Esprit d'analyse",
    category: 'leadership',
    description:
      "J'examine chaque situation sous différents angles pour identifier les patterns et anticiper les implications. Cette approche analytique m'aide à prendre des décisions éclairées et à optimiser les performances des solutions que je développe.",
    icon: Search,
    isMain: true,
  },
  // Compétences de collaboration
  {
    id: 'communication',
    name: 'Communication',
    category: 'collaboration',
    description:
      "J'excelle dans la transmission d'informations techniques complexes en adaptant mon discours à mon interlocuteur. Cette compétence facilite la collaboration avec les équipes pluridisciplinaires et assure une compréhension mutuelle des enjeux et des solutions proposées.",
    icon: MessageCircle,
    isMain: true,
  },
  {
    id: 'travail-equipe',
    name: "Travail d'équipe",
    category: 'collaboration',
    description:
      "La collaboration est au cœur de ma philosophie professionnelle. Je partage volontiers mes connaissances et j'écoute activement les idées de mes coéquipiers pour créer une synergie collective qui dépasse la somme des compétences individuelles.",
    icon: Users,
    isMain: true,
  },
  {
    id: 'sens-contact',
    name: 'Sens du contact',
    category: 'collaboration',
    description:
      "Ma facilité relationnelle me permet de créer rapidement un climat de confiance avec mes collaborateurs et clients. J'apprécie les échanges humains qui enrichissent ma compréhension des besoins et renforcent la cohésion des équipes projet.",
    icon: Handshake,
  },
  // Compétences personnelles
  {
    id: 'adaptabilite',
    name: 'Adaptabilité',
    category: 'personal',
    description:
      "Les évolutions technologiques et les changements de contexte ne me déstabilisent pas. Au contraire, je m'adapte rapidement aux nouvelles méthodes de travail et aux outils émergents pour maintenir mon efficacité et rester à la pointe des tendances.",
    icon: Shuffle,
    isMain: true,
  },
  {
    id: 'autonomie',
    name: 'Autonomie',
    category: 'personal',
    description:
      "Ma capacité à travailler de manière indépendante me permet de gérer efficacement mes responsabilités sans supervision constante. Je prends les décisions nécessaires en gardant toujours à l'esprit les objectifs globaux et les contraintes du projet.",
    icon: User,
    isMain: true,
  },
];

// Fonction utilitaire pour obtenir la couleur de fond selon la catégorie
export const getSoftSkillCategoryBgClass = (
  category: SoftSkill['category']
): string => {
  switch (category) {
    case 'leadership':
      return 'bg-purple-600 group-hover:bg-slate-100 group-hover:text-purple-600'; // Leadership - violet pour l'autorité
    case 'collaboration':
      return 'bg-teal-600 group-hover:bg-slate-100 group-hover:text-teal-600'; // Collaboration - bleu-vert pour l'harmonie
    case 'personal':
      return 'bg-indigo-600 group-hover:bg-slate-100 group-hover:text-indigo-600'; // Personnel - indigo pour l'introspection
    default:
      return 'bg-gray-600 group-hover:bg-slate-100 group-hover:text-gray-600';
  }
};

// Composant SoftSkills
export default function SoftSkills() {
  return (
    <section id="soft-skills" className="lg:min-h-screen">
      <h3 className="pt-20 pb-2 text-cyan-400 border-b-2 border-b-stone-500 w-fit mx-auto">
        Compétences transversales
      </h3>
      <section className="pt-20 grid grid-cols-1 lg:grid-cols-2 gap-6">
        {softSkills.map((skill) => {
          const Icon = skill.icon;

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
                flex justify-center p-4 mb-2 text-slate-100 w-fit mx-auto rounded-t-lg 
                transition-transform duration-200 ${getSoftSkillCategoryBgClass(
                  skill.category
                )}
              `}
              >
                <Icon size={40} />
              </h4>
              <p
                className={`
                text-justify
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
