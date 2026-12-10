import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer
      className="border-t border-white/8 bg-[#0d0d10] mt-16"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/45">
        <div className="text-center sm:text-left">
          <p className="font-semibold text-white/70">
            Davi Fernandes — Engenharia da Computação
          </p>
          <p className="mt-1">
            Portfólio construído com React, Vite, Tailwind CSS &amp; React Router.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="hover:text-[#f0197d] transition-colors">
            Início
          </Link>
          <Link to="/artigos" className="hover:text-[#f0197d] transition-colors">
            Radar Tech
          </Link>
          <Link to="/sobre" className="hover:text-[#f0197d] transition-colors">
            Sobre
          </Link>
        </div>
      </div>
    </footer>
  );
}
