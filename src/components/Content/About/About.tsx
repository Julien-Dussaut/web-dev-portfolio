export default function About() {
  return (
    <section
      id="a-propos"
      className="min-h-screen bg-slate-200 pt-10 pb-10 max-w-screen px-4"
    >
      <h2 className="bg-gradient-to-r from-blue-900 to-blue-500 text-transparent bg-clip-text text-center text-5xl lg:text-7xl font-bold font-poppins">
        &Agrave; propos de moi
      </h2>
      <div className="w-24 mx-auto h-1 bg-gradient-to-r from-blue-900 to-blue-500 mt-6 mb-3" />
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-center mt-24 my-auto">
        <p className="w-full lg:mt-10 lg:w-3/4 mx-auto flex items-center text-xl lg:text-2xl text-justify font-inter">
          Développeur autodidacte depuis 10 ans. Ma formation intensive et
          l&apos;obtention de mon titre professionnel m&apos;ont permis de
          professionnaliser mes développements. <br />
          <br />
          Mes expériences antérieures m&apos;aident à comprendre les attentes de
          l&apos;utilisateur final et d&apos;adapter mon code en conséquence.
        </p>
        <article className="w-full lg:mt-10 lg:w-2/3 xl:w-3/4 mx-auto rounded-md border-2 border-black bg-[#111113] text-slate-50 font-vscode">
          <aside className="bg-[#1F1F23] rounded-t-sm h-10 w-full flex items-center gap-4">
            <span className="block size-3 ml-4 rounded-full bg-[#FF5F56]" />
            <span className="block size-3 rounded-full bg-[#FFBD2E]" />
            <span className="block size-3 rounded-full bg-[#27CA3F]" />
          </aside>
          <p className="whitespace-pre text-xs lg:text-2xl xl:text-xl px-6 py-12">
            <span className="text-purple-400">const</span>{' '}
            <span className="text-blue-400">developer</span>{' '}
            <span className="text-gray-100">=</span>{' '}
            <span className="text-gray-400">{'{'}</span>
            {'\n'}
            <span className="pl-4 text-green-400">name</span>
            <span className="text-gray-100">: </span>
            <span className="text-yellow-300">&quot;Julien Dussaut&quot;</span>
            <span className="text-gray-400">,</span>
            {'\n'}
            <span className="pl-4 text-green-400">skills</span>
            <span className="text-gray-100">: </span>
            <span className="text-gray-400">{'{'}</span>
            {'\n'}
            <span className="pl-8 text-green-400">languages</span>
            <span className="text-gray-100">: </span>
            <span className="text-gray-400">[</span>
            {'\n'}
            <span className="pl-12 text-yellow-300">&quot;HTML&quot;</span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;CSS&quot;</span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;PHP&quot;</span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;MySQL&quot;</span>
            <span className="text-gray-400">, </span>
            {'\n'}
            <span className="pl-12 text-yellow-300">
              &quot;JavaScript&quot;
            </span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;TypeScript&quot;</span>
            <span className="text-gray-400">, </span>
            {'\n'}
            <span className="pl-8 text-gray-400">],</span>
            {'\n'}
            <span className="pl-8 text-green-400">technologies</span>
            <span className="text-gray-100">: </span>
            <span className="text-gray-400">[</span>
            {'\n'}
            <span className="pl-12 text-yellow-300">&quot;Symfony&quot;</span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;React&quot;</span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;Next.js&quot;</span>
            <span className="text-gray-400">, </span>
            {'\n'}
            <span className="pl-12 text-yellow-300">&quot;Express&quot;</span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;TailwindCSS&quot;</span>
            <span className="text-gray-400">, </span>
            {'\n'}
            <span className="pl-12 text-yellow-300">&quot;Doctrine&quot;</span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;Prisma&quot;</span>
            {'\n'}
            <span className="pl-8 text-gray-400">],</span>
            {'\n'}
            <span className="pl-8 text-green-400">soft</span>
            <span className="text-gray-100">: </span>
            <span className="text-gray-400">[</span>
            {'\n'}
            <span className="pl-12 text-yellow-300">
              &quot;Problem solving&quot;
            </span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;organized&quot;</span>
            <span className="text-gray-400">, </span>
            {'\n'}
            <span className="pl-12 text-yellow-300">
              &quot;analytical mind&quot;
            </span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;team work&quot;</span>
            <span className="text-gray-400">, </span>
            {'\n'}
            <span className="pl-12 text-yellow-300">
              &quot;interpersonal skills&quot;
            </span>
            <span className="text-gray-400">, </span>
            <span className="text-yellow-300">&quot;autonomy&quot;</span>
            <span className="text-gray-400">, </span>
            {'\n'}
            <span className="pl-12 text-yellow-300">
              &quot;Natural communicant&quot;
            </span>
            {'\n'}
            <span className="pl-4 text-gray-400">{'}'}</span>
            {'\n'}
            <span className="text-gray-400">{'}'}</span>
          </p>
        </article>
      </section>
      {/* <h3 className="pt-20 pb-2 text-cyan-400 border-b-2 border-b-stone-500 w-fit flex justify-center mx-auto">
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
      </p> */}
    </section>
  );
}
