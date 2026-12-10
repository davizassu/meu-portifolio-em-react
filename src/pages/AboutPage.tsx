import { Link } from "react-router-dom";
import Icons from "../components/Icons";
import SectionCard from "../components/SectionCard";
import Tag from "../components/Tag";

export default function AboutPage() {
  return (
    <div
      className="px-4 sm:px-6 py-8 sm:py-10 max-w-5xl mx-auto"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <p className="text-xs tracking-[0.3em] text-[#f0197d] uppercase mb-6 flex items-center gap-2">
        <span className="w-4 h-px bg-[#f0197d]" />
        sobre mim &amp; competências
      </p>

      {/* Profile Overview */}
      <SectionCard className="mb-8 relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-[#7c3aed]/10 blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
          <div className="flex-shrink-0 flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-[#f0197d]/20 to-[#7c3aed]/20 border border-white/10 text-5xl">
            👨‍💻
          </div>
          <div className="flex-1 space-y-4">
            <div>
              <h1
                className="text-3xl sm:text-4xl font-black uppercase leading-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  background: "linear-gradient(90deg, #f0197d, #a78bfa)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                DAVI FERNANDES
              </h1>
              <p className="text-white/50 font-semibold text-xs tracking-widest uppercase mt-1">
                Estudante de Engenharia da Computação
              </p>
            </div>

            <p className="text-white/75 text-sm sm:text-base leading-relaxed">
              Estudante de{" "}
              <strong className="text-white">Engenharia da Computação</strong>{" "}
              com foco na interseção entre{" "}
              <strong className="text-white">
                tecnologia e estratégia de negócios
              </strong>
              . Transformo requisitos complexos em soluções estruturadas e tenho
              forte atuação em{" "}
              <strong className="text-white">ideação de produtos</strong> e{" "}
              <strong className="text-white">comunicação estratégica</strong> —
              garantindo que cada inovação seja não só construída, mas também
              compreendida e valorizada.
            </p>

            <p className="text-white/65 text-sm leading-relaxed">
              Minha abordagem une fundamentos sólidos de programação, modelagem
              de dados relacionais e engenharia de software com visão de
              produto: levantamento de requisitos, prototipação e defesa
              executiva através de pitches orientados a impacto real.
            </p>
          </div>
        </div>
      </SectionCard>

      {/* Skills Matrix */}
      <h2
        className="text-2xl sm:text-3xl font-black uppercase mb-4"
        style={{ fontFamily: "var(--font-display)" }}
      >
        STACK &amp; FERRAMENTAS
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
        {/* Card A: Linguagens */}
        <SectionCard>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#f0197d]">
              <Icons.Code />
            </span>
            <h3
              className="text-lg font-black uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              LINGUAGENS
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#f0197d] text-[#f0197d] bg-[#f0197d]/10 text-xs font-semibold">
              <Icons.Python /> Python
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#a78bfa] text-[#a78bfa] bg-[#7c3aed]/10 text-xs font-semibold">
              <Icons.C /> C / C++
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#93c5fd] text-[#93c5fd] bg-[#3b82f6]/10 text-xs font-semibold">
              <Icons.JS /> JavaScript / TS
            </span>
          </div>
        </SectionCard>

        {/* Card B: Dados & Arq. */}
        <SectionCard>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#67e8f9]">
              <Icons.Database />
            </span>
            <h3
              className="text-lg font-black uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              DADOS &amp; ARQ.
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <Tag label="SQL" color="cyan" />
            <Tag label="Modelagem Relacional" color="cyan" />
            <Tag label="MySQL" color="blue" />
            <Tag label="PostgreSQL" color="blue" />
            <Tag label="Foreign Keys" color="purple" />
          </div>
        </SectionCard>

        {/* Card C: Ferramentas */}
        <SectionCard>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#f0197d]">
              <Icons.Git />
            </span>
            <h3
              className="text-lg font-black uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              FERRAMENTAS
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#f0197d] text-[#f0197d] bg-[#f0197d]/10 text-xs font-semibold">
              <Icons.Git /> Git
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#f0197d] text-[#f0197d] bg-[#f0197d]/10 text-xs font-semibold">
              <Icons.Git /> GitHub
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#93c5fd] text-[#93c5fd] bg-[#3b82f6]/10 text-xs font-semibold">
              <Icons.Docker /> Docker
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#a78bfa] text-[#a78bfa] bg-[#7c3aed]/10 text-xs font-semibold">
              <Icons.Figma /> Figma
            </span>
          </div>
        </SectionCard>

        {/* Card D: Softwares */}
        <SectionCard>
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#93c5fd]">
              <Icons.VSCode />
            </span>
            <h3
              className="text-lg font-black uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              SOFTWARES
            </h3>
          </div>
          <div className="flex flex-wrap gap-2.5 items-center">
            <div className="flex items-center gap-2 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white/75 bg-white/5">
              <Icons.VSCode />
              <span>VS Code</span>
            </div>
            <div className="flex items-center gap-2 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white/75 bg-white/5">
              <Icons.Notion />
              <span>Notion</span>
            </div>
            <div className="flex items-center gap-2 border border-white/10 rounded-full px-3 py-1.5 text-xs text-white/75 bg-white/5">
              <Icons.Canva />
              <span>Canva</span>
            </div>
          </div>
        </SectionCard>

        {/* Card E: Estratégia & Produto */}
        <SectionCard className="md:col-span-2">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-[#f0197d]">
              <Icons.Pitch />
            </span>
            <h3
              className="text-lg font-black uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              ESTRATÉGIA &amp; PRODUTO
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#f0197d] text-[#f0197d] bg-[#f0197d]/10 text-xs font-semibold">
              <Icons.Agile /> Metodologias Ágeis
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#a78bfa] text-[#a78bfa] bg-[#7c3aed]/10 text-xs font-semibold">
              <Icons.Pitch /> Pitch de Produto
            </span>
            <Tag label="Ideação & Escopo" color="blue" />
            <Tag label="Levantamento de Requisitos" color="cyan" />
          </div>
        </SectionCard>
      </div>

      {/* CTA Banner */}
      <SectionCard className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-[#f0197d]/25">
        <div>
          <h3
            className="text-lg font-black uppercase mb-1"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Quer ver essa visão aplicada na prática?
          </h3>
          <p className="text-xs sm:text-sm text-white/60">
            Confira os estudos de caso de projetos ou explore o Radar Tech
            integrado via API.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/projetos/granorte"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#f0197d] hover:bg-[#d8156f] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Ver Case Granorte <Icons.Arrow />
          </Link>
          <Link
            to="/artigos"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/15 hover:border-[#67e8f9]/50 text-white/85 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Radar Tech
          </Link>
        </div>
      </SectionCard>
    </div>
  );
}
