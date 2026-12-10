import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import Icons from "../components/Icons";
import SectionCard from "../components/SectionCard";
import Tag from "../components/Tag";
import { fetchTechArticles } from "../services/devtoApi";
import type { DevArticle } from "../types/portfolio";

const TOPIC_FILTERS = [
  { id: "programming", label: "Programação" },
  { id: "python", label: "Python" },
  { id: "javascript", label: "JavaScript" },
  { id: "react", label: "React" },
  { id: "ai", label: "IA & Dados" },
];

export default function ArticlesPage() {
  const [selectedTag, setSelectedTag] = useState("programming");
  const [searchTerm, setSearchTerm] = useState("");
  const [articles, setArticles] = useState<DevArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadArticles = useCallback(
    (tagToFetch: string, signal?: AbortSignal) => {
      setLoading(true);
      setError(null);
      fetchTechArticles(tagToFetch, 12, signal)
        .then((data) => {
          setArticles(data);
          setLoading(false);
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === "AbortError") return;
          const message =
            err instanceof Error
              ? err.message
              : "Não foi possível buscar os artigos da API pública.";
          setError(message);
          setLoading(false);
        });
    },
    []
  );

  useEffect(() => {
    const controller = new AbortController();
    loadArticles(selectedTag, controller.signal);
    return () => controller.abort();
  }, [selectedTag, loadArticles]);

  const filteredArticles = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return articles;
    return articles.filter(
      (article) =>
        article.title.toLowerCase().includes(query) ||
        article.description.toLowerCase().includes(query) ||
        article.user.name.toLowerCase().includes(query) ||
        article.tag_list.some((t) => t.toLowerCase().includes(query))
    );
  }, [articles, searchTerm]);

  return (
    <div
      className="px-4 sm:px-6 py-8 sm:py-10 max-w-5xl mx-auto"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <div className="mb-8">
        <p className="text-xs tracking-[0.3em] text-[#67e8f9] uppercase mb-2 flex items-center gap-2">
          <span className="w-4 h-px bg-[#67e8f9]" />
          catálogo dinâmico • api pública dev.to
        </p>
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-black uppercase leading-tight mb-3"
          style={{ fontFamily: "var(--font-display)" }}
        >
          RADAR TECH
        </h1>
        <p className="text-white/65 text-sm sm:text-base max-w-2xl leading-relaxed">
          Curadoria em tempo real de artigos da comunidade global de
          desenvolvimento via consumo direto da API REST pública do{" "}
          <strong className="text-white">DEV Community</strong>. Filtre por
          tecnologia ou clique em um item para abrir sua rota de detalhes.
        </p>
      </div>

      {/* Filters & Search */}
      <SectionCard className="mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrar por tópico">
            {TOPIC_FILTERS.map((topic) => {
              const active = selectedTag === topic.id;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedTag(topic.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    active
                      ? "bg-[#f0197d] border-[#f0197d] text-white shadow-md shadow-[#f0197d]/25"
                      : "bg-white/5 border-white/10 text-white/70 hover:text-white hover:border-white/25"
                  }`}
                >
                  {topic.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none">
              <Icons.Search />
            </span>
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar título, autor ou tag..."
              aria-label="Buscar artigos carregados"
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#0d0d10] border border-white/12 text-xs sm:text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#f0197d] transition-colors"
            />
          </div>
        </div>
      </SectionCard>

      {/* Loading State */}
      {loading && (
        <div aria-live="polite" aria-busy="true">
          <div className="flex items-center gap-3 text-xs text-[#67e8f9] uppercase tracking-widest mb-4">
            <span className="w-4 h-4 rounded-full border-2 border-[#67e8f9] border-t-transparent animate-spin" />
            Carregando publicações em tempo real...
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="rounded-2xl border border-white/8 bg-[#16161c] overflow-hidden animate-pulse"
              >
                <div className="h-36 bg-white/5" />
                <div className="p-5 space-y-3">
                  <div className="h-4 w-20 rounded-full bg-white/10" />
                  <div className="h-5 w-full rounded bg-white/10" />
                  <div className="h-5 w-2/3 rounded bg-white/10" />
                  <div className="h-10 w-full rounded bg-white/5" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <SectionCard className="border-red-500/35 bg-red-500/5 text-center py-10">
          <div className="w-12 h-12 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-400 flex items-center justify-center mx-auto mb-4">
            <Icons.Alert />
          </div>
          <h2
            className="text-xl font-black uppercase mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Falha na comunicação com a API
          </h2>
          <p className="text-sm text-white/65 max-w-md mx-auto mb-6">{error}</p>
          <button
            type="button"
            onClick={() => loadArticles(selectedTag)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f0197d] hover:bg-[#d8156f] text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            <Icons.Refresh /> Tentar novamente
          </button>
        </SectionCard>
      )}

      {/* Empty Search Result */}
      {!loading && !error && filteredArticles.length === 0 && (
        <SectionCard className="text-center py-10">
          <p className="text-white/70 text-sm mb-3">
            Nenhum artigo encontrado para{" "}
            <strong className="text-white">&quot;{searchTerm}&quot;</strong>{" "}
            neste tópico.
          </p>
          <button
            type="button"
            onClick={() => setSearchTerm("")}
            className="text-xs font-bold uppercase tracking-wider text-[#f0197d] hover:underline"
          >
            Limpar filtro de busca
          </button>
        </SectionCard>
      )}

      {/* Dynamic Articles Grid */}
      {!loading && !error && filteredArticles.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredArticles.map((article) => {
            const cover = article.cover_image || article.social_image;
            return (
              <Link
                key={article.id}
                to={`/artigos/${article.id}`}
                className="rounded-2xl border border-white/8 bg-[#16161c] hover:border-[#f0197d]/50 hover:bg-[#1e1e28] transition-all overflow-hidden flex flex-col justify-between group"
              >
                <div>
                  {cover ? (
                    <div className="h-36 w-full overflow-hidden bg-[#0d0d10] border-b border-white/8">
                      <img
                        src={cover}
                        alt={article.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  ) : (
                    <div className="h-36 w-full bg-gradient-to-br from-[#f0197d]/15 via-[#16161c] to-[#7c3aed]/20 border-b border-white/8 flex items-center justify-center text-white/30">
                      <Icons.Code />
                    </div>
                  )}

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <Tag
                        label={`#${article.tag_list[0] || selectedTag}`}
                        color="purple"
                      />
                      <span className="inline-flex items-center gap-1 text-[11px] text-white/45">
                        <Icons.Clock /> {article.reading_time_minutes} min
                      </span>
                    </div>

                    <h2 className="font-bold text-base text-white group-hover:text-[#f0197d] transition-colors line-clamp-2 mb-2">
                      {article.title}
                    </h2>
                    <p className="text-xs text-white/60 line-clamp-3 leading-relaxed">
                      {article.description}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-4 pt-3 border-t border-white/8 flex items-center justify-between text-xs text-white/50">
                  <div className="flex items-center gap-2 min-w-0">
                    {article.user.profile_image_90 && (
                      <img
                        src={article.user.profile_image_90}
                        alt={article.user.name}
                        className="w-5 h-5 rounded-full object-cover border border-white/15"
                      />
                    )}
                    <span className="truncate">{article.user.name}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[#f0197d] flex-shrink-0">
                    <Icons.Heart /> {article.public_reactions_count}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
