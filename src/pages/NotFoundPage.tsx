import { Link } from "react-router-dom";
import Icons from "../components/Icons";
import SectionCard from "../components/SectionCard";

export default function NotFoundPage() {
  return (
    <div
      className="px-4 sm:px-6 py-16 max-w-2xl mx-auto text-center"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <SectionCard>
        <p className="text-xs tracking-[0.3em] text-[#f0197d] uppercase mb-2">
          erro 404
        </p>
        <h1
          className="text-3xl sm:text-4xl font-black uppercase mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Página não encontrada
        </h1>
        <p className="text-white/60 text-sm mb-6">
          O endereço acessado não corresponde a nenhuma rota disponível neste
          portfólio.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f0197d] hover:bg-[#d8156f] text-white text-xs font-bold uppercase tracking-wider transition-colors"
        >
          <Icons.Back /> Voltar para o Início
        </Link>
      </SectionCard>
    </div>
  );
}
