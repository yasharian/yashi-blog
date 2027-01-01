export interface TocItem {
        /** Anchor id, generated with the same slugger rehype-slug uses. */
        id: string;
        text: string;
        level: 2 | 3;
}

export interface PostMeta {
        slug: string;
        title: string;
        /** ISO date, YYYY-MM-DD */
        date: string;
        description: string;
        tags: string[];
        readingMinutes: number;
        toc: TocItem[];
        /** Optional 16:9 poster filename inside static/img/ (frontmatter `poster`, falling back to `cover`) */
        poster?: string;
}

export interface TagSummary {
        tag: string;
        count: number;
}

/** Minimal essay summary for the docs-shell sidebar (no body, no TOC). */
export interface NavEssay {
        slug: string;
        title: string;
        date: string;
}
