export type ContentBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'callout'; text: string }
  | { type: 'code'; code: string; language?: string };

export interface ProjectMeta {
  slug: string;
  title: string;
  category: 'Engineering' | 'Software' | 'Data' | 'Design';
  tags: string[];
  summary: string;
  date: string;
  image: string;
  status?: 'live' | 'coming-soon';
  links?: { label: string; href: string }[];
  content: ContentBlock[];
  embed?: 'model-viewer';
}

export interface BlogMeta {
  slug: string;
  title: string;
  dateLabel: string;
  sortDate: string;
  summary: string;
  image: string;
  // CSS object-position for the hero photo, e.g. 'center 30%'. Only needed
  // when a portrait-orientation source photo gets cropped into the site's
  // wide banner treatment and the default center crop cuts off the subject.
  imagePosition?: string;
  content: ContentBlock[];
}
