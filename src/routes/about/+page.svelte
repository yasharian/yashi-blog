<script lang="ts">
        import Seo from '$lib/components/Seo.svelte';
        import Breadcrumbs from '$lib/components/Breadcrumbs.svelte';
        import { site } from '$lib/config';
        import { u } from '$lib/utils/urls';
</script>

<Seo title="About" description={`About ${site.name} and the person behind it.`} path="/about" />

<section class="py-10 sm:py-12">
        <div class="mx-auto max-w-3xl">
                <Breadcrumbs items={[{ label: 'home', href: '/' }, { label: 'about' }]} />
                <p class="mt-6 text-xs text-accent">// about</p>
                <h1 class="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                        Why a blog about good memories?
                </h1>

                <div class="prose mt-8">
                        <p>
                                Hi — I'm {site.author}, and this is {site.name}. Most of what I remember about my own life
                                comes from a handful of vivid scenes: a kitchen table, a certain song, a conversation that
                                changed my mind. Everything else has quietly blurred. That bothered me, so I started
                                treating memory as a skill instead of an accident — reading the research, testing the
                                techniques, and writing down what actually survives a busy week.
                        </p>
                        <p>
                                The essays here are my working notes on <strong>how we make, keep, and retrieve good
                                memories</strong>: memory palaces and spaced repetition, yes, but also the slower tools —
                                notebooks, rituals, deliberate attention, and the way a story told twice becomes a story
                                kept forever.
                        </p>

                        <h2>What you'll find</h2>
                        <ul>
                                <li>Practical memory techniques, tested on real material, with honest failure reports.</li>
                                <li>Notes from cognitive science, translated out of the jargon.</li>
                                <li>Small rituals and journaling prompts that make ordinary days easier to recall.</li>
                        </ul>

                        <h2>A note to my future self</h2>
                        <p>
                                This page is the one place on the blog meant to be personal. If you're reading this and
                                you <em>are</em> me: edit this file (<code>src/routes/about/+page.svelte</code>), replace
                                this paragraph with your own story, and keep it honest. That's the whole point.
                        </p>
                </div>

                <p class="mt-10 text-sm text-muted">
                        Want to browse instead?
                        <a href={u('/')} class="text-accent transition-colors duration-200 hover:text-accent-hover"
                            >Start with the newest essay</a
                        >.
                </p>
        </div>
</section>
