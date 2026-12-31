import GithubSlugger from 'github-slugger';
import type { TocItem } from '$lib/types';

/** Strip inline markdown (links, emphasis, code spans, footnote refs). */
function plainText(raw: string): string {
        return raw
                .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1') // [text](url) → text
                .replace(/\[\^[^\]]+\]/g, '') // [^1] footnote references
                .replace(/[*_`~]/g, '') // emphasis and inline code markers
                .trim();
}

/**
 * Extract the h2/h3 table of contents from raw markdown source.
 *
 * Runs at build time only (this module lives in src/lib/server). It mirrors
 * rehype-slug's id generation — both use github-slugger, walking headings in
 * document order — so the ids here always match the anchors rendered by
 * mdsvex.
 */
export function extractToc(markdown: string): TocItem[] {
        const slugger = new GithubSlugger();
        const items: TocItem[] = [];

        let fence: string | null = null;

        for (const line of markdown.split(/\r?\n/)) {
                const fenceMatch = line.match(/^\s{0,3}(```+|~~~+)\s*\S*\s*$/);
                if (fenceMatch) {
                        const marker = fenceMatch[1][0].repeat(3);
                        if (!fence) {
                                fence = marker;
                        } else if (line.trim().startsWith(fence)) {
                                fence = null;
                        }
                        continue;
                }
                if (fence) continue;

                const heading = line.match(/^(#{2,3})\s+(.+?)\s*#*\s*$/);
                if (heading) {
                        const level = heading[1].length as 2 | 3;
                        const text = plainText(heading[2]);
                        if (text) items.push({ id: slugger.slug(text), text, level });
                }
        }

        return items;
}
