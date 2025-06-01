import { UserRoundCog } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="lg:min-h-screen">
      <h3 className="pt-20 pb-2 text-cyan-400 border-b-2 border-b-stone-500 w-fit flex justify-center mx-auto">
        <UserRoundCog className="mr-2" /> À propos
      </h3>
      <p className="py-16 text-justify">
        Je transforme des concepts complexes en solutions numériques élégantes
        et performantes et j&apos;attache une grande importance au respect des
        bonnes pratiques du développement web afin d&apos;optimiser
        l&apos;ensemble des éléments des applications que je mets au point. Mes
        connaissances en{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Symfony
        </a>
        ,{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Express
        </a>
        ,{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          React
        </a>{' '}
        et{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Laravel
        </a>{' '}
        me permettent de développer des applications de bout en bout. La{' '}
        <a
          href="#soft-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          collaboration
        </a>
        ,{' '}
        <a
          href="#soft-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          la résolution de problème
        </a>{' '}
        ainsi que le{' '}
        <a
          href="#soft-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          sens du contact
        </a>{' '}
        sont des compétences que je saurais mettre à votre service.
      </p>
      <p className="py-16 text-justify">
        Je navigue aisément entre le backend et le frontend.{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Symfony
        </a>{' '}
        et{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Laravel
        </a>{' '}
        me permettent de développer des applications professionnelles complètes
        et complexes,{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Express
        </a>{' '}
        m&apos;aide à créer rapidement des{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          API REST
        </a>{' '}
        performantes et sécurisées. Celles-ci, couplées avec{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          React
        </a>{' '}
        me servent à mettre en place des sites web modernes et reactifs.
        L&apos;utilisation de{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Typescript
        </a>{' '}
        en surcouche du{' '}
        <a
          href="#hard-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Javascript
        </a>{' '}
        accèlere mon processus de développement grâce au typage des données.
      </p>
      <p className="py-16 text-justify">
        Au-delà des lignes de code, je crois profondément en la valeur de la{' '}
        <a
          href="#soft-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          collaboration
        </a>
        . Mon approche{' '}
        <a
          href="#soft-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          communicative
        </a>{' '}
        et mon{' '}
        <a
          href="#soft-skills"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          adaptabilité
        </a>{' '}
        me permettent de m&apos;intégrer rapidement dans les équipes, de
        comprendre les besoins spécifiques de chaque projet et de contribuer
        efficacement à l&apos;atteinte des objectifs communs. Je suis également
        capable de voir plus loin que le développement en cours afin d&apos;être
        force de proposition.
      </p>
    </section>
  );
}
