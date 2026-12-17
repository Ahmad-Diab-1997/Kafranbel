import type { APIRoute, GetStaticPaths } from 'astro';
import { href, isLocale, langPaths, type Locale } from '../../i18n';
import { services } from '../../data/services';
import { projects, projectCategories } from '../../data/projects';
import { newsItems, newsTypes } from '../../data/news';
import { mainNav } from '../../data/navigation';

export const getStaticPaths = (() => langPaths()) satisfies GetStaticPaths;

export interface SearchEntry {
  type: string;
  title: string;
  text: string;
  url: string;
}

const typeLabel = {
  service: { ar: 'خدمة', en: 'Service' },
  project: { ar: 'مشروع', en: 'Project' },
  page: { ar: 'صفحة', en: 'Page' },
};

function buildIndex(lang: Locale): SearchEntry[] {
  const pages: SearchEntry[] = mainNav.flatMap((n) => [n, ...(n.children ?? [])])
    .filter((n, i, all) => all.findIndex((m) => m.path === n.path) === i)
    .map((n) => ({
      type: typeLabel.page[lang],
      title: n.label[lang],
      text: n.description?.[lang] ?? '',
      url: href(lang, n.path),
    }));

  return [
    ...services.map((s) => ({
      type: typeLabel.service[lang],
      title: s.title[lang],
      text: `${s.summary[lang]} ${s.description[lang]}`,
      url: href(lang, `services/${s.slug}`),
    })),
    ...projects.map((p) => ({
      type: `${typeLabel.project[lang]} · ${projectCategories[p.category].label[lang]}`,
      title: p.title[lang],
      text: p.summary[lang],
      url: href(lang, `projects/${p.slug}`),
    })),
    ...newsItems.map((n) => ({
      type: newsTypes[n.type].label[lang],
      title: n.title[lang],
      text: n.summary[lang],
      url: href(lang, `news/${n.slug}`),
    })),
    ...pages,
  ];
}

export const GET: APIRoute = ({ params }) => {
  const lang = params.lang;
  if (!isLocale(lang)) return new Response('Not found', { status: 404 });
  return new Response(JSON.stringify(buildIndex(lang)), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
