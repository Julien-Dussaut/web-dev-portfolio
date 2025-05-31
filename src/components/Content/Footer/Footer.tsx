export default function Footer() {
  return (
    <footer
      id="footer"
      className="text-center text-sm py-2 mt-5 lg:mt-0 border-t-2 border-t-slate-300"
    >
      <p>
        Site réalisé par{' '}
        <a
          href="https://github.com/Julien-Dussaut"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Julien Dussaut
        </a>{' '}
        avec{' '}
        <a
          href="https://fr.react.dev/"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          React
        </a>
        .
        <br />
        Les icônes proviennent de{' '}
        <a
          href="https://simpleicons.org/?q=react"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Simpleicons.org
        </a>{' '}
        ,{' '}
        <a
          href="https://lucide.dev/https://simpleicons.org/?q=react"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          Lucide.dev
        </a>{' '}
        et{' '}
        <a
          href="https://devicons-react.vercel.app/"
          className="inline-block text-cyan-400 hover:-translate-y-1 transition-transform duration-500"
        >
          devicons-react
        </a>
        .
      </p>
    </footer>
  );
}
