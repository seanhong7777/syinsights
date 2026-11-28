import yaml from 'js-yaml';
import koRaw from './content/ko.yaml?raw';
import enRaw from './content/en.yaml?raw';
import siteRaw from './content/site.yaml?raw';

export type Lang = 'ko' | 'en';

const dict: Record<Lang, any> = {
  ko: yaml.load(koRaw),
  en: yaml.load(enRaw),
};

export const site: any = yaml.load(siteRaw);

export function t(lang: Lang) {
  return dict[lang];
}

/** Page keys and their URL slugs (same slug in both languages). */
export const pages = {
  home: '',
  services: 'services',
  how: 'how-we-work',
  about: 'about',
  insights: 'insights',
  contact: 'contact',
} as const;

export type PageKey = keyof typeof pages;

export function href(lang: Lang, key: PageKey | string, hash = '') {
  const slug = key in pages ? pages[key as PageKey] : key;
  const base = lang === 'ko' ? '/' : '/en/';
  return (slug ? `${base}${slug}/` : base) + hash;
}

/** Turns "\n" in a YAML string into line breaks (rendered with white-space: pre-line). */
export function lines(s: string) {
  return (s ?? '').split('\n');
}

export function getPosts(lang: Lang) {
  const mods =
    lang === 'ko'
      ? import.meta.glob('./content/insights/ko/*.md', { eager: true })
      : import.meta.glob('./content/insights/en/*.md', { eager: true });
  return Object.entries(mods)
    .map(([file, mod]: [string, any]) => ({
      slug: file.split('/').pop()!.replace(/\.md$/, ''),
      ...mod.frontmatter,
      Content: mod.Content,
    }))
    .sort((a: any, b: any) => (a.date < b.date ? 1 : -1));
}

export function formatDate(lang: Lang, d: string) {
  const date = new Date(d + 'T12:00:00Z');
  return lang === 'ko'
    ? `${date.getUTCFullYear()}년 ${date.getUTCMonth() + 1}월 ${date.getUTCDate()}일`
    : date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}
