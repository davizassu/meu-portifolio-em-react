import { Link, useParams } from "react-router-dom";
import Icons from "../components/Icons";
import SectionCard from "../components/SectionCard";
import Tag from "../components/Tag";
import { projectsData } from "../data/projects";

export default function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <div
        className="px-4 sm:px-6 py-16 max-w-3xl mx-auto text-center"
        style={{ fontFamily: "var(--font-body)" }}
      >
        <SectionCard>
          <p className="text-xs uppercase tracking-[0.25em] text-[#f0197d] mb-2">
            Erro 404
          </p>
          <h1
            className="text-2xl sm:text-3xl font-black uppercase mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Projeto não encontrado
          </h1>
          <p className="text-white/60 text-sm mb-6">
            O estudo de caso solicitado não existe ou foi movido.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f0197d] text-white text-xs font-bold uppercase tracking-wider"
          >
            <Icons.Back /> Voltar ao início
          </Link>
        </SectionCard>
      </div>
    );
  }

  const isPink = project.accentColor === "pink";
  const otherProject = projectsData.find((item) => item.slug !== project.slug);

  return (
    <div
      className="px-4 sm:px-6 py-8 sm:py-10 max-w-3xl mx-auto"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <Link
        to="/"
        className={`inline-flex items-center gap-2 text-sm mb-8 hover:gap-3 transition-all ${
          isPink ? "text-[#f0197d]" : "text-[#a78bfa]"
        }`}
      >
        <Icons.Back /> voltar ao portfólio
      </Link>

      <div>
        <Tag label={project.category} color={isPink ? "pink" : "purple"} />
      </div>

      <div className="flex items-center gap-4 mt-4 mb-2">
        <span
          className={`w-12 h-12 flex-shrink-0 rounded-2xl flex items-center justify-center border ${
            isPink
              ? "bg-[#f0197d]/15 border-[#f0197d]/30 text-[#f0197d]"
              : "bg-[#7c3aed]/15 border-[#7c3aed]/30 text-[#a78bfa]"
          }`}
        >
          {project.iconName === "camera" ? <Icons.Camera /> : <Icons.Bot />}
        </span>
        <div>
          <h1
            className="text-2xl sm:text-4xl md:text-5xl font-black uppercase leading-tight"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {project.title}
          </h1>
          <p className="text-white/45 text-xs sm:text-sm mt-1">
            {project.subtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 my-6">
        {project.technologies.map((tech) => (
          <Tag key={tech.label} label={tech.label} color={tech.color} />
        ))}
      </div>

      <div className="space-y-5 mt-8">
        <SectionCard>
          <div className="flex items-center gap-3 mb-3">
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold border ${
                isPink
                  ? "bg-[#f0197d]/20 border-[#f0197d]/40 text-[#f0197d]"
                  : "bg-[#7c3aed]/20 border-[#7c3aed]/40 text-[#a78bfa]"
              }`}
              style={{ fontFamily: "var(--font-display)" }}
            >
              01
            </span>
            <h2
              className="text-lg font-black uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              O DESAFIO
            </h2>
          </div>
          <p className="text-white/75 text-sm sm:text-base leading-relaxed">
            {project.challenge}
          </p>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center gap-3 mb-3">
            <span
              className="w-8 h-8 rounded-full bg-[#3b82f6]/20 border border-[#3b82f6]/40 flex items-center justify-center text-[#93c5fd] text-sm font-bold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              02
            </span>
            <h2
              className="text-lg font-black uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              A SOLUÇÃO
            </h2>
          </div>
          <p className="text-white/75 text-sm sm:text-base leading-relaxed">
            {project.solution}
          </p>
        </SectionCard>

        <SectionCard>
          <div className="flex items-center gap-3 mb-3">
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center text-lg border ${
                isPink
                  ? "bg-[#f0197d]/20 border-[#f0197d]/40 text-[#f0197d]"
                  : "bg-[#7c3aed]/20 border-[#7c3aed]/40 text-[#a78bfa]"
              }`}
            >
              ✦
            </span>
            <h2
              className="text-lg font-black uppercase"
              style={{ fontFamily: "var(--font-display)" }}
            >
              MEU IMPACTO
            </h2>
          </div>
          <p className="text-white/75 text-sm sm:text-base leading-relaxed">
            {project.impact}
          </p>
        </SectionCard>
      </div>

      {otherProject && (
        <div className="mt-10 pt-6 border-t border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-xs uppercase tracking-widest text-white/40">
            Próximo estudo de caso
          </span>
          <Link
            to={`/projetos/${otherProject.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#f0197d] transition-colors"
          >
            {otherProject.title} <Icons.Arrow />
          </Link>
        </div>
      )}
    </div>
  );
}
