import type { APIRoute } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import { CATEGORIES, TOPICS } from '../data/topics';

export interface SearchDoc {
  url: string;
  title: string;
  shortTitle: string;
  categoryId: string;
  categoryName: string;
  categoryAccent: string;
  difficulty: string;
  interactiveType: string;
  order: number;
  summary: string;
  tags: string[];
  headings: string[];
  content: string;
}

function decodeHtmlEntities(text: string): string {
  return text
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&times;/g, '×')
    .replace(/&Omega;/g, 'Ω')
    .replace(/&mu;/g, 'μ');
}

function stripAstroToText(source: string): { headings: string[]; content: string } {
  // Remove frontmatter
  let cleaned = source.replace(/^---[\s\S]*?---\s*/, '');
  // Remove scripts, styles, and HTML comments
  cleaned = cleaned
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');

  // Extract h2 / h3 headings before stripping tags
  const headings: string[] = [];
  const headingMatches = cleaned.matchAll(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/gi);
  for (const m of headingMatches) {
    const hText = decodeHtmlEntities(m[1].replace(/<[^>]+>/g, ''))
      .replace(/\s+/g, ' ')
      .trim();
    if (hText && !headings.includes(hText)) {
      headings.push(hText);
    }
  }

  // Replace tags with space, remove simple Astro JSX expressions like {var}
  const plain = decodeHtmlEntities(
    cleaned
      .replace(/<[^>]+>/g, ' ')
      .replace(/\{[^{}]*\}/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();

  return { headings, content: plain };
}

export const GET: APIRoute = async () => {
  const topicsDir = path.resolve(process.cwd(), 'src/pages/topics');
  const docs: SearchDoc[] = TOPICS.map((topic) => {
    const category = CATEGORIES.find((c) => c.id === topic.categoryId);
    const filePath = path.join(topicsDir, `${topic.slug}.astro`);
    let headings: string[] = [];
    let content = '';

    if (fs.existsSync(filePath)) {
      const raw = fs.readFileSync(filePath, 'utf8');
      const extracted = stripAstroToText(raw);
      headings = extracted.headings;
      content = extracted.content;
    }

    return {
      url: topic.externalUrl ?? `/topics/${topic.slug}`,
      title: topic.title,
      shortTitle: topic.shortTitle,
      categoryId: topic.categoryId,
      categoryName: category?.name ?? topic.categoryId,
      categoryAccent: category?.accent ?? '#38bdf8',
      difficulty: topic.difficulty,
      interactiveType: topic.interactiveType,
      order: topic.order,
      summary: topic.summary,
      tags: topic.tags,
      headings,
      content,
    };
  });

  return new Response(JSON.stringify({ generatedAt: new Date().toISOString(), docs }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
