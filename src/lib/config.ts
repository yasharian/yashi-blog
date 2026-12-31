/**
 * Central site configuration. The values below already match the
 * yasharian/yashi-blog project-pages deployment:
 *   canonical origin  = https://yasharian.github.io
 *   base path         = /yashi-blog  (injected by the deploy workflow)
 *
 * If you publish under a different domain, only change `site.url` here.
 */
export const site = {
        name: 'Yashi Days',
        url: 'https://yasharian.github.io',
        author: 'Yashar Alizadeh',
        description:
                'Essays on how we make, keep, and retrieve good memories — techniques, notebooks, and small rituals worth repeating.',
        language: 'en'
} as const;

export const nav = [
        { href: '/', label: 'Essays' },
        { href: '/tags', label: 'Tags' },
        { href: '/about', label: 'About' }
] as const;

export const POSTS_PER_PAGE = 6;

/**
 * giscus comments. Enable Discussions on the repository, generate the values
 * at https://giscus.app, and paste them here. While repo/repoId/categoryId
 * are empty the comment section is simply not rendered.
 */
export const giscus = {
        repo: '',
        repoId: '',
        category: 'Announcements',
        categoryId: '',
        mapping: 'pathname',
        reactionsEnabled: '1',
        inputPosition: 'top',
        lang: 'en'
} as const;
