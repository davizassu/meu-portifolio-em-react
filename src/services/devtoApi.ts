import type { DevArticle, DevArticleDetail } from "../types/portfolio";

const BASE_URL = "https://dev.to/api";

export async function fetchTechArticles(
  tag = "programming",
  perPage = 9,
  signal?: AbortSignal
): Promise<DevArticle[]> {
  const params = new URLSearchParams({
    per_page: String(perPage),
  });

  if (tag && tag !== "all") {
    params.set("tag", tag);
  } else {
    params.set("top", "7");
  }

  const response = await fetch(`${BASE_URL}/articles?${params.toString()}`, {
    signal,
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Falha ao carregar artigos da API (HTTP ${response.status}).`
    );
  }

  const data: unknown = await response.json();
  if (!Array.isArray(data)) {
    throw new Error("Formato inesperado retornado pela API pública.");
  }

  return data as DevArticle[];
}

export async function fetchTechArticleById(
  id: string,
  signal?: AbortSignal
): Promise<DevArticleDetail> {
  const response = await fetch(
    `${BASE_URL}/articles/${encodeURIComponent(id)}`,
    {
      signal,
      headers: {
        Accept: "application/json",
      },
    }
  );

  if (response.status === 404) {
    throw new Error("Artigo não encontrado na base de dados da API.");
  }

  if (!response.ok) {
    throw new Error(
      `Não foi possível carregar os detalhes do item (HTTP ${response.status}).`
    );
  }

  const data: unknown = await response.json();
  return data as DevArticleDetail;
}
