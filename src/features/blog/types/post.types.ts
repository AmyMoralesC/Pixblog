/** Every visible string ships in both languages; CSS shows the active one. */
export interface Localized {
  es: string;
  en: string;
}

export interface Post {
  slug: string;
  title: Localized;
  summary: Localized;
  image: string;
  author: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  reads: number;
  comments: number;
}

export interface Writer {
  name: string;
  image: string;
  beat: Localized;
  quote: Localized;
}
