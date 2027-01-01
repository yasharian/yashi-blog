import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { extractToc } from './markdown';
import type { PostMeta, TagSummary } from '$lib/types';

/**
 * Build-time post pipeline: reads src/posts/*.md from disk, parses
 * frontmatter, extracts the table of contents and derives reading time.
 *
 * Server-only. Never import this module from components or universal loads —
 * it depends on node:fs and runs while the static site is prerendered.
 */

const POSTS_DIR = path.resolve(process.cwd(), 'src/posts');

let cache: PostMeta[] | null = null;

/** Frontmatter image keys: non-empty string filenames only. */
function pickImage(value: unknown): string | undefined {
        return typeof value === 'string' && value.trim() ? value.trim() : undefined;
}

function parsePost(filename: string): PostMeta {
        const raw = fs.readFileSync(path.join(POSTS_DIR, filename), 'utf8');
        const { data, content } = matter(raw);

        const words = content.split(/\s+/).filter(Boolean).length;

        return {
                slug: filename.replace(/\.md$/, ''),
                title: typeof data.title === 'string' && data.title ? data.title : filename,
                date: typeof data.date === 'string' ? data.date : '1970-01-01',
                description: typeof data.description === 'string' ? data.description : '',
                tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
                readingMinutes: Math.max(1, Math.round(words / 220)),
                toc: extractToc(content),
                poster: pickImage(data.poster) ?? pickImage(data.cover)
        };
}

/** All posts, newest first. Cached for the duration of the build. */
export function listPosts(): PostMeta[] {
        if (!cache) {
                cache = fs
                        .readdirSync(POSTS_DIR)
                        .filter((f) => f.endsWith('.md'))
                        .map(parsePost)
                        .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
        }
        return cache;
}

export function getPost(slug: string): PostMeta | undefined {
        return listPosts().find((p) => p.slug === slug);
}

/** Distinct tags with post counts, most-used first. */
export function listTags(): TagSummary[] {
        const counts = new Map<string, number>();
        for (const post of listPosts()) {
                for (const tag of post.tags) {
                        counts.set(tag, (counts.get(tag) ?? 0) + 1);
                }
        }
        return [...counts.entries()]
                .map(([tag, count]) => ({ tag, count }))
                .sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag));
}
