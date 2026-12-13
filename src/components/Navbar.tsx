import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import Icons from "./Icons";

const links = [
  { rota: "/", nome: "Início" },
  { rota: "/artigos", nome: "Radar Tech" },
  { rota: "/sobre", nome: "Sobre" },
];

export default function Navbar() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/8 bg-[#0d0d10]/85 backdrop-blur-md"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setMenuAberto(false)}
          className="flex items-center gap-2.5 group"
        >
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#f0197d] to-[#7c3aed] flex items-center justify-center text-white font-black text-xs shadow-lg shadow-[#f0197d]/20">
            DF
          </span>
          <div className="flex flex-col">
            <span
              className="text-xs sm:text-sm font-black uppercase tracking-wider text-white group-hover:text-[#f0197d] transition-colors"
              style={{ fontFamily: "var(--font-display)" }}
            >
              DAVI FERNANDES
            </span>
            <span className="text-[10px] tracking-[0.2em] uppercase text-white/40 hidden sm:block">
              Eng. da Computação
            </span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-2">
          {links.map((item) => (
            <NavLink
              key={item.rota}
              to={item.rota}
              end={item.rota === "/"}
              className={({ isActive }) =>
                `px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest transition-all ${
                  isActive
                    ? "bg-[#f0197d]/15 text-[#f0197d] border border-[#f0197d]/40"
                    : "text-white/65 hover:text-white hover:bg-white/5 border border-transparent"
                }`
              }
            >
              {item.nome}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuAberto(!menuAberto)}
          className="md:hidden p-2 rounded-xl border border-white/10 bg-[#16161c] text-white/80 hover:text-white hover:border-[#f0197d]/40 transition-colors"
        >
          {menuAberto ? <Icons.Close /> : <Icons.Menu />}
        </button>
      </div>

      {menuAberto && (
        <nav className="md:hidden border-t border-white/8 bg-[#121218] px-4 py-4 flex flex-col gap-2">
          {links.map((item) => (
            <NavLink
              key={item.rota}
              to={item.rota}
              end={item.rota === "/"}
              onClick={() => setMenuAberto(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl text-xs font-semibold uppercase tracking-widest transition-all ${
                  isActive
                    ? "bg-[#f0197d]/15 text-[#f0197d] border border-[#f0197d]/40"
                    : "text-white/70 hover:text-white hover:bg-white/5 border border-transparent"
                }`
              }
            >
              {item.nome}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
