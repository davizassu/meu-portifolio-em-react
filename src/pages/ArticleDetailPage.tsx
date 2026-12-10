import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Icons from "../components/Icons";
import SectionCard from "../components/SectionCard";
import Tag from "../components/Tag";
import { fetchTechArticleById } from "../services/devtoApi";
import type { DevArticleDetail } from "../types/portfolio";

export default function ArticleDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [article, setArticle] = useState<DevArticleDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadDetail = useCallback(
    (signal?: AbortSignal) => {
      if (!id) {
        setError("Identificador do artigo inválido.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);
      fetchTechArticleById(id, signal)
        .then((data) => {
          setArticle(data);
          setLoading(false);
        })
        .catch((err: unknown) => {
          if (err instanceof DOMException && err.name === "AbortError") return;
          const message =
            err instanceof Error
              ? err.message
              : "Erro ao buscar detalhes do artigo na API.";
          setError(message);
          setLoading(false);
        });
    },
    [id]
  );

  useEffect(() => {
    const controller = new AbortController();
    loadDetail(controller.signal);
    return () => controller.abort();
  }, [loadDetail]);

  const rawTags = article
    ? Array.isArray(article.tags)
      ? article.tags
      : Array.isArray(article.tag_list)
        ? article.tag_list
        : []
    : [];

  const previewParagraphs = article?.body_markdown
    ? article.body_markdown
        .split(/\n{2,}/)
        .map((block) => block.replace(/^#+\s*/gm, "").trim())
        .filter(
          (block) =>
            block.length > 40 &&
            !block.startsWith("```") &&
            !block.startsWith("---") &&
            !block.startsWith("![")
        )
        .slice(0, 4)
    : [];

  return (
    <div
      className="px-4 sm:px-6 py-8 sm:py-10 max-w-3xl mx-auto"
      style={{ fontFamily: "var(--font-body)" }}
    >
      <Link
        to="/artigos"
        className="inline-flex items-center gap-2 text-[#67e8f9] text-sm mb-8 hover:gap-3 transition-all"
      >
        <Icons.Back /> voltar ao Radar Tech
      </Link>

      {loading && (
        <SectionCard className="animate-pulse space-y-4">
          <div className="flex items-center gap-3 text-xs text-[#67e8f9] uppercase tracking-widest">
            <span className="w-4 h-4 rounded-full border-2 border-[#67e8f9] border-t-transparent animate-spin" />
            Carregando detalhes do item...
          </div>
          <div className="h-52 w-full rounded-xl bg-white/5" />
          <div className="h-8 w-3/4 rounded bg-white/10" />
          <div className="h-4 w-1/2 rounded bg-white/10" />
          <div className="h-24 w-full rounded bg-white/5" />
        </SectionCard>
      )}

      {!loading && error && (
        <SectionCard className="border-red-500/35 bg-red-500/5 text-center py-10">
          <div className="w-12 h-12 rounded-2xl bg-red-500/15 border border-red-500/30 text-red-400 flex items-center justify-center mx-auto mb-4">
            <Icons.Alert />
          </div>
          <h1
            className="text-xl sm:text-2xl font-black uppercase mb-2"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Não foi possível exibir este item
          </h1>
          <p className="text-sm text-white/65 max-w-md mx-auto mb-6">{error}</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => loadDetail()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#f0197d] hover:bg-[#d8156f] text-white text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <Icons.Refresh /> Tentar novamente
            </button>
            <Link
              to="/artigos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-white/80 hover:text-white text-xs font-bold uppercase tracking-wider"
            >
              Voltar ao catálogo
            </Link>
          </div>
        </SectionCard>
      )}

      {!loading && !error && article && (
        <article className="space-y-6">
          {(article.cover_image || article.social_image) && (
            <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#16161c]">
              <img
                src={article.cover_image || article.social_image}
                alt={article.title}
                className="w-full max-h-80 object-cover"
              />
            </div>
          )}

          <SectionCard>
            <div className="flex flex-wrap gap-2 mb-4">
              {rawTags.map((tag) => (
                <Tag key={tag} label={`#${tag}`} color="cyan" />
              ))}
            </div>

            <h1
              className="text-2xl sm:text-3xl font-black leading-snug mb-4"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-5 border-b border-white/8 text-xs text-white/55">
              <div className="flex items-center gap-3">
                {article.user.profile_image_90 && (
                  <img
                    src={article.user.profile_image_90}
                    alt={article.user.name}
                    className="w-9 h-9 rounded-full border border-white/15 object-cover"
                  />
                )}
                <div>
                  <p className="text-white font-semibold text-sm">
                    {article.user.name}
                  </p>
                  <p className="text-white/45">
                    @{article.user.username} • {article.readable_publish_date}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="inline-flex items-center gap-1">
                  <Icons.Clock /> {article.reading_time_minutes} min de leitura
                </span>
                <span className="inline-flex items-center gap-1 text-[#f0197d] font-semibold">
                  <Icons.Heart /> {article.public_reactions_count} reações
                </span>
              </div>
            </div>

            <div className="space-y-4 text-sm sm:text-base text-white/75 leading-relaxed">
              {article.description && (
                <p className="text-white font-medium bg-white/5 border border-white/8 rounded-xl p-4">
                  {article.description}
                </p>
              )}

              {previewParagraphs.length > 0 ? (
                previewParagraphs.map((paragraph, index) => (
                  <p key={index} className="break-words">
                    {paragraph}
                  </p>
                ))
              ) : (
                <p>
                  Acesse o artigo completo abaixo para conferir os exemplos de
                  código, discussões e comentários na comunidade DEV.
                </p>
              )}
            </div>

            <div className="mt-8 pt-5 border-t border-white/8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <span className="text-xs text-white/45">
                Comentários na publicação: {article.comments_count}
              </span>
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#f0197d] hover:bg-[#d8156f] text-white text-xs font-bold uppercase tracking-wider transition-colors"
              >
                Ler artigo completo no DEV.to <Icons.External />
              </a>
            </div>
          </SectionCard>
        </article>
      )}
    </div>
  );
}
