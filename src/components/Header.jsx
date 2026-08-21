import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

  return (
    <header className="bg-terracotta shadow-sm">
      <div className="flex items-center justify-between px-6 py-4">
        <Link
          to="/"
          className="font-heading text-lg font-bold tracking-wide text-white"
          onClick={closeMenu}
        >
          Patas do Bem 🐾
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link to="/" className="text-white/90 hover:text-white transition">
            Início
          </Link>
          <a href="#" className="text-white/90 hover:text-white transition">
            Adotar
          </a>
          <a href="#" className="text-white/90 hover:text-white transition">
            Sobre
          </a>
          <Link to="/login" className="text-white/90 hover:text-white transition">
            Entrar
          </Link>
          <Link
            to="/cadastro"
            className="rounded-full bg-sage px-4 py-2 text-sm font-semibold text-white hover:opacity-90 transition"
          >
            Cadastrar ONG
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden text-white"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {isOpen && (
        <nav className="md:hidden flex flex-col gap-1 px-6 pb-4 text-white">
          <Link
            to="/"
            className="py-2 border-b border-white/10 text-white/90 hover:text-white transition"
            onClick={closeMenu}
          >
            Início
          </Link>
          <a
            href="#"
            className="py-2 border-b border-white/10 text-white/90 hover:text-white transition"
            onClick={closeMenu}
          >
            Adotar
          </a>
          <a
            href="#"
            className="py-2 border-b border-white/10 text-white/90 hover:text-white transition"
            onClick={closeMenu}
          >
            Sobre
          </a>
          <Link
            to="/login"
            className="py-2 border-b border-white/10 text-white/90 hover:text-white transition"
            onClick={closeMenu}
          >
            Entrar
          </Link>
          <Link
            to="/cadastro"
            className="mt-3 rounded-full bg-sage px-4 py-2 text-center text-sm font-semibold text-white hover:opacity-90 transition"
            onClick={closeMenu}
          >
            Cadastrar ONG
          </Link>
        </nav>
      )}
    </header>
  );
}
