export type ArticleStatus =
  | "draft"
  | "review"
  | "scheduled"
  | "published"
  | "archived";

export type ArticlePriority = "low" | "normal" | "high" | "critical";

export interface GeoPoint {
  lat: number;
  lng: number;
}

export interface ArticleCard {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  municipality: string;
  publishedAt: string;
  coverImageUrl: string;
  isBreaking: boolean;
  priority: ArticlePriority;
}

export interface ArticleDetail extends ArticleCard {
  contentText: string;
  updatedAt: string;
  aiSummary: string;
  seoTitle: string;
  seoDescription: string;
}

export interface MapMarker {
  id: string;
  title: string;
  category: string;
  urgency: ArticlePriority;
  point: GeoPoint;
  imageUrl?: string;
  href: string;
}

export interface EditorialRole {
  id: string;
  name:
    | "superadmin"
    | "editor_jefe"
    | "periodista"
    | "redactor"
    | "moderador"
    | "comercial"
    | "analista";
}

export interface AlertSummary {
  id: string;
  title: string;
  severity: string;
}
