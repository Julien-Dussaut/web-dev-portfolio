export default function Hero() {
  return (
    <section
      id="accueil"
      className="flex flex-col items-center mx-2 justify-center h-[calc(100vh-7rem)] max-w-screen bg-gray-100"
    >
      <h1 className="text-4xl md:text-8xl mb-14 font-bold font-poppins w-full text-center -translate-y-6 bg-gradient-to-r from-blue-900 to-blue-500 text-transparent bg-clip-text">
        Développeur fullstack *
      </h1>
      <h2 className="w-full flex justify-center items-center mb-14 text-xl md:text-4xl text-center font-inter text-gray-400">
        Je créé des application web modernes et pragmatique avec une logique
        métier optimisée et orientée utilisateur
      </h2>
      <article className="flex flex-col items-center lg:flex-row w-full lg:w-2/3 justify-around mt-10 text-3xl gap-4">
        <a
          href="#projects"
          className="w-5/6 lg:w-1/2 text-center px-2 py-4 rounded-full bg-gradient-to-br from-blue-900 to-blue-500 text-gray-100 hover:-translate-y-1 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-500 border-4 border-blue-900"
        >
          Découvrir mes projets
        </a>
        <a
          href="#stack"
          className="w-5/6 lg:w-1/2 text-center px-2 py-4 rounded-full bg-gray-100 border-4 border-gray-400 hover:bg-blue-500/30 hover:text-blue-500 transition-all duration-300 hover:border-blue-500"
        >
          Ma stack
        </a>
      </article>
      <p className="w-full text-center font-inter italic absolute bottom-0 flex justify-end p-6 text-sm md:text-lg bg-gradient-to-r from-blue-900 to-blue-500 text-transparent bg-clip-text z-0">
        *Avec une préfèrence notable pour le backend...
      </p>
    </section>
  );
}
