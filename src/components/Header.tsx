import { FiArrowUpRight } from "react-icons/fi";

export default function Header() {
  return (
    <header>
      <nav className="wrap" aria-label="Project navigation">
        <a className="signature" href="https://caioapolonio.dev/" aria-label="Caio Apolonio’s portfolio">
          <i aria-hidden="true" /><span>caio_apolonio<em>:~$</em></span>
        </a>
        <a className="project-link" href="https://caioapolonio.dev/#projects">projects</a>
        <a className="source" href="https://github.com/caioapolonio/magic-bg-remover">
          source code <FiArrowUpRight aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}
