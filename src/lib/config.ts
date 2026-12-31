/**
 * Central site configuration. The values below match the GitHub Pages
 * project-pages deployment:
 *   site.url  = https://yasharian.github.io/yashi-blog/ (full public base URL)
 *   base path = /yashi-blog (injected by the deploy workflow as BASE_PATH)
 *
 * `absolute()` in `$lib/utils/urls` avoids duplicating the base path when
 * `site.url` already ends with it. There is currently no custom domain and
 * no `static/CNAME`.
 */
export const site = {
        name: 'Yashi Days',
        url: 'https://yasharian.github.io/yashi-blog/',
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

/**
 * Footer artwork — a 16:9 scene shown as a full-bleed band at the top of the
 * footer. The scene is composed with its subject at the bottom, so the band
 * renders it `object-bottom` to keep that subject on the band's lower edge.
 * This SVG is a placeholder; replace it with the generated PNG when ready.
 */
export const footerArt = '/img/footer-scene.svg';

/**
 * Footer contact/social links, rendered in this order. Any entry with an empty
 * `href` is simply hidden; `phone` and `email` may be given with or without
 * their `tel:` / `mailto:` scheme (a bare value gets the scheme added).
 */
export const footerLinks = [
        { label: 'phone', href: 'tel:+989912012183' },
        { label: 'email', href: 'mailto:yasharian1383@gmail.com' },
        { label: 'linkedin', href: 'https://www.linkedin.com/in/yashar-alizadeh-66aa63288/' },
        { label: 'github', href: 'https://github.com/yasharian' }
] as const;

/** External projects shown in the footer, each with a small square icon. */
export const footerProjects = [
        { name: 'Hobbab', href: 'https://hobbab.ir', icon: '/img/hobbab-emblem.png' }
] as const;
