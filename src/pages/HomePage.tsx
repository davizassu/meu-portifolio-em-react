import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icons from "../components/Icons";
import SectionCard from "../components/SectionCard";
import Tag from "../components/Tag";
import { projectsData } from "../data/projects";
import { fetchTechArticles } from "../services/devtoApi";
import type { DevArticle } from "../types/portfolio";

export default function HomePage() {
  const [articles, setArticles] = useState<DevArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadHighlights = useCallback((signal?: AbortSignal) => {
    setLoading(true);
    setError(null);
    fetchTechArticles("programming", 3, signal)
      .then((data) => {
        setArticles(data);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        const message =
          err instanceof Error
            ? err.message
            : "Erro inesperado ao conectar com a API pública.";
        setError(message);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    loadHighlights(controller.signal);
    return () => controller.abort();
  }, [loadHighlights]);

  return (
    <div
      className="px-4 sm:px-6 py-8 sm:py-10 max-w-5xl mx-auto"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <p className="text-xs tracking-[0.3em] text-[#f0197d] uppercase mb-6 sm:mb-8 flex items-center gap-2">
        <span className="w-4 h-px bg-[#f0197d]" />
        portfólio &amp; catálogo
      </p>

      {/* === HERO / ABOUT CARD === */}
      <SectionCard className="mb-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-[#f0197d]/8 blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">
          <div className="flex-shrink-0 flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-gradient-to-br from-[#f0197d]/20 to-[#7c3aed]/20 border border-white/10 text-4xl sm:text-5xl">
            👨‍💻
          </div>
          <div className="flex-1">
            <p className="text-xs tracking-[0.2em] text-white/40 uppercase mb-1">
              olá, eu sou
            </p>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-tight mb-2"
              style={{
                fontFamily: "var(--font-display)",
                background: "linear-gradient(90deg, #f0197d, #a78bfa)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              DAVI FERNANDES
            </h1>
            <p className="text-white/50 font-semibold text-xs tracking-widest uppercase mb-4">
              Engenharia da Computação • Produto &amp; Estratégia
            </p>
            <p className="text-white/70 text-sm sm:text-base leading-relaxed max-w-2xl mb-6">
              Estudante de{" "}
              <strong className="text-white">Engenharia da Computação</strong>{" "}
              com foco na interseção entre{" "}
              <strong className="text-white">
                tecnologia e estratégia de negócios
              </strong>
              . Transformo requisitos complexos em soluções estruturadas e atuo
              em{" "}
              <strong className="text-white">ideação de produtos</strong> e{" "}
              <strong className="text-white">comunicação estratégica</strong>.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/sobre"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f0197d] hover:bg-[#d8156f] text-white text-xs font-bold uppercase tracking-wider transition-all"
              >
                Conhecer trajetória <Icons.Arrow />
              </Link>
              <Link
                to="/artigos"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 bg-white/5 hover:border-[#a78bfa]/60 hover:text-[#a78bfa] text-white/85 text-xs font-bold uppercase tracking-wider transition-all"
              >
                Explorar Radar Tech (API)
              </Link>
            </div>
          </div>
        </div>
      </SectionCard>

      {/* === FEATURED PROJECTS === */}
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3">
          <h2
            className="text-2xl sm:text-3xl font-black uppercase"
            style={{ fontFamily: "var(--font-display)" }}
          >
            PROJETOS
          </h2>
          <span className="px-2.5 py-0.5 rounded-full bg-[#f0197d]/20 border border-[#f0197d]/30 text-[#f0197d] text-xs font-bold">
            0{projectsData.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
        {projectsData.map((project) => {
          const isPink = project.accentColor === "pink";
          return (
            <Link
              key={project.slug}
              to={`/projetos/${project.slug}`}
              className={`text-left rounded-2xl border border-white/8 bg-[#16161c] p-5 sm:p-6 transition-all group relative overflow-hidden flex flex-col justify-between ${
                isPink
                  ? "hover:border-[#f0197d]/50 hover:bg-[#1e1e28]"
                  : "hover:border-[#7c3aed]/50 hover:bg-[#1e1e28]"
              }`}
            >
              <div
                className={`absolute top-0 right-0 w-40 h-40 rounded-full blur-2xl pointer-events-none transition-all ${
                  isPink
                    ? "bg-[#f0197d]/5 group-hover:bg-[#f0197d]/10"
                    : "bg-[#7c3aed]/5 group-hover:bg-[#7c3aed]/10"
                }`}
              />
              <div>
                <div className="flex items-start justify-between mb-4">
                  <Tag
                    label={project.category}
                    color={isPink ? "pink" : "purple"}
                  />
                  <span
                    className={`text-white/30 group-hover:translate-x-1 transition-all ${
                      isPink
                        ? "group-hover:text-[#f0197d]"
                        : "group-hover:text-[#a78bfa]"
                    }`}
                  >
                    <Icons.Arrow />
                  </span>
                </div>
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center border ${
                      isPink
                        ? "bg-[#f0197d]/15 border-[#f0197d]/30 text-[#f0197d]"
                        : "bg-[#7c3aed]/15 border-[#7c3aed]/30 text-[#a78bfa]"
                    }`}
                  >
                    {project.iconName === "camera" ? (
                      <Icons.Camera />
                    ) : (
                      <Icons.Bot />
                    )}
                  </span>
                  <h3
                    className="text-xl sm:text-2xl font-black uppercase"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.shortTitle}
                  </h3>
                </div>
                <p className="text-white/60 text-sm leading-relaxed">
                  {project.summary}
                </p>
              </div>
              <p
                className={`mt-4 text-xs font-semibold ${
                  isPink ? "text-[#f0197d]/85" : "text-[#a78bfa]/85"
                }`}
              >
                {project.highlight}
              </p>
            </Link>
          );
        })}
      </div>

      {/* === LIVE PUBLIC API PREVIEW === */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
        <div>
          <p className="text-xs tracking-[0.25em] text-[#67e8f9] uppercase mb-1">
            consumo em tempo real • dev.to api
          </p>
          <h2
            className="text-2xl sm:text-3xl font-black uppercase"
            style={{ fontFamily: "var(--font-display)" }}
          >
            RADAR TECH
          </h2>
        </div>
        <Link
          to="/artigos"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#f0197d] hover:text-[#ff4da0] transition-colors"
        >
          Ver catálogo completo <Icons.Arrow />
        </Link>
      </div>

      {loading && (
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-4"
          aria-live="polite"
          aria-busy="true"
        >
          {[1, 2, 3].map((placeholder) => (
            <div
              key={placeholder}
              className="rounded-2xl border border-white/8 bg-[#16161c] p-5 animate-pulse space-y-3"
            >
              <div className="h-4 w-24 rounded-full bg-white/10" />
              <div className="h-5 w-full rounded bg-white/10" />
              <div className="h-5 w-3/4 rounded bg-white/10" />
              <div className="h-12 w-full rounded bg-white/5" />
            </div>
          ))}
        </div>
      )}

      {!loading && error && (
        <SectionCard className="border-red-500/30 bg-red-500/5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3 text-red-300">
              <span className="mt-0.5 text-red-400">
                <Icons.Alert />
              </span>
              <div>
                <p className="font-bold text-sm text-white">
                  Erro ao carregar o Radar Tech
                </p>
                <p className="text-xs text-red-200/80 mt-0.5">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => loadHighlights()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-[#f0197d] hover:bg-[#d8156f] text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Icons.Refresh /> Tentar novamente
            </button>
          </div>
        </SectionCard>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {articles.map((article) => (
            <Link
              key={article.id}
              to={`/artigos/${article.id}`}
              className="rounded-2xl border border-white/8 bg-[#16161c] p-5 hover:border-[#06b6d4]/50 hover:bg-[#1e1e28] transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Tag
                    label={`#${article.tag_list[0] || "tech"}`}
                    color="cyan"
                  />
                  <span className="inline-flex items-center gap-1 text-[11px] text-white/45">
                    <Icons.Clock /> {article.reading_time_minutes} min
                  </span>
                </div>
                <h3 className="font-bold text-base text-white group-hover:text-[#67e8f9] transition-colors line-clamp-2 mb-2">
                  {article.title}
                </h3>
                <p className="text-xs text-white/55 line-clamp-3 leading-relaxed">
                  {article.description}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/8 flex items-center justify-between text-xs text-white/50">
                <span className="truncate max-w-[140px]">
                  {article.user.name}
                </span>
                <span className="inline-flex items-center gap-1 text-[#f0197d]">
                  <Icons.Heart /> {article.public_reactions_count}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
