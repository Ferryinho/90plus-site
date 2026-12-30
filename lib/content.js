import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';

const DIR = path.join(process.cwd(), 'content');

export const TYPES = {
  recap: { label: 'Récap', plural: 'Récaps', href: '/recaps' },
  analyse: { label: 'Avant-match', plural: 'Analyses', href: '/analyses' },
  actu: { label: 'Actu', plural: 'Actus', href: '/actus' },
};

export function getArticles(type) {
  const all = fs
    .readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, f), 'utf8'));
      return { ...data, slug: f.replace(/\.md$/, ''), body: content };
    })
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return type ? all.filter((a) => a.type === type) : all;
}

export function getArticle(slug) {
  const a = getArticles().find((x) => x.slug === slug);
  if (!a) return null;
  return { ...a, html: marked.parse(a.body) };
}
