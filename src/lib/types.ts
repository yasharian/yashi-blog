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
        /** Optional cover image filename inside src/lib/assets/posts/ */
        cover?: string;
}

export interface TagSummary {
        tag: string;
        count: number;
}
