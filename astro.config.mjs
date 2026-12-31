// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightThemeNext from 'starlight-theme-next';
import starlightPageActions from 'starlight-page-actions'
import svelte from '@astrojs/svelte';

// https://astro.build/config
export default defineConfig({
    site: 'https://show-note.flashsoft.eu',
    integrations: [starlight({
        title: 'Show Note',
        favicon: '/images/128_logo.png',
        customCss: ['./src/styles/custom.css'],
        head: [
            {
                tag: 'meta',
                attrs: {
                    property: 'og:image',
                    content: 'https://show-note.flashsoft.eu/images/og-banner.webp',
                },
            },
            {
                tag: 'meta',
                attrs: {
                    name: 'twitter:image',
                    content: 'https://show-note.flashsoft.eu/images/og-banner.webp',
                },
            },
        ],
        logo: {
            src: './src/assets/128_logo.webp',
        },
        plugins: [starlightThemeNext(), starlightPageActions({
            share: true
        })],
        editLink: {
        baseUrl: 'https://github.com/andrei0x309/docs-show-note/edit/main/',
       },
        social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/andrei0x309/show-note' }],
        sidebar: [
            {
                label: 'Getting Started',
                items: [{ autogenerate: { directory: 'docs' } }]
            },
            {
                label: 'Support',
                items: [
                    { label: 'Changelog', slug: 'changelog' },
                    { label: 'Related projects', slug: 'related-projects' },
                ],
            },
        ],
		}), svelte()],
});