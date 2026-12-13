import { Artigo } from "../types/portfolio";

const URL_API = "https://dev.to/api/articles";

export async function buscarArtigos(
  tag: string,
  quantidade: number
): Promise<Artigo[]> {
  const resposta = await fetch(`${URL_API}?tag=${tag}&per_page=${quantidade}`);

  if (!resposta.ok) {
    throw new Error("Erro ao carregar os artigos da API.");
  }

  const dados = await resposta.json();
  return dados;
}

export async function buscarArtigoPorId(id: string): Promise<Artigo> {
  const resposta = await fetch(`${URL_API}/${id}`);

  if (!resposta.ok) {
    throw new Error("Não foi possível carregar os detalhes deste artigo.");
  }

  const dados = await resposta.json();
  return dados;
}
