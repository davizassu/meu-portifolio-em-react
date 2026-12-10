export type TagColor = "pink" | "purple" | "blue" | "cyan";

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  accentColor: "pink" | "purple";
  iconName: "camera" | "bot";
  summary: string;
  highlight: string;
  challenge: string;
  solution: string;
  impact: string;
  technologies: { label: string; color: TagColor }[];
}

export interface DevArticleUser {
  name: string;
  username: string;
  profile_image_90?: string;
}

export interface DevArticle {
  id: number;
  title: string;
  description: string;
  readable_publish_date: string;
  published_at: string;
  url: string;
  comments_count: number;
  public_reactions_count: number;
  reading_time_minutes: number;
  tag_list: string[];
  cover_image: string | null;
  social_image?: string;
  user: DevArticleUser;
}

export interface DevArticleDetail extends DevArticle {
  body_html?: string;
  body_markdown?: string;
  tags?: string[];
}
