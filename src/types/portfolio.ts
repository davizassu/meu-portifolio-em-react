export interface Tecnologia {
  nome: string;
  cor: string;
}

export interface Projeto {
  slug: string;
  titulo: string;
  tituloCurto: string;
  subtitulo: string;
  categoria: string;
  corDestaque: string;
  icone: string;
  resumo: string;
  destaque: string;
  desafio: string;
  solucao: string;
  impacto: string;
  tecnologias: Tecnologia[];
}

export interface Artigo {
  id: number;
  title: string;
  description: string;
  readable_publish_date: string;
  url: string;
  comments_count: number;
  public_reactions_count: number;
  reading_time_minutes: number;
  tag_list: string[];
  tags?: string[];
  cover_image: string | null;
  social_image?: string;
  body_markdown?: string;
  user: {
    name: string;
    username: string;
    profile_image_90?: string;
  };
}
