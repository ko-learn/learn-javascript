// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-javascript).
	base: '/learn-javascript',
	integrations: [
		starlight({
			title: 'Learn JavaScript',
			description: "Belajar JavaScript dan Node.js dalam bahasa Indonesia dengan fokus membaca dan meninjau kode: tipe data, fungsi, array, async, modul, error, dan jebakan umum kode buatan AI.",
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			lastUpdated: false,
			editLink: { baseUrl: 'https://github.com/ko-learn/learn-javascript/edit/main/' },
			customCss: ['./src/styles/fonts.css', './src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro', ThemeSelect: './src/components/ThemeSelect.astro' },
			head: [{ tag: 'meta', attrs: { name: 'theme-color', content: 'hsl(295 70% 48%)' } }, { tag: 'meta', attrs: { property: 'og:image', content: 'https://ko-learn.github.io/learn-javascript/og.png' } }, { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://ko-learn.github.io/learn-javascript/og.png' } }, { tag: 'script', content: "(function(){try{var f=localStorage.getItem('reading-font');if(f==='inter'||f==='plex'||f==='serif')document.documentElement.dataset.font=f;}catch(e){}})();" }, { tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Mulai', 'getting-started'),
				section('Data', 'data'),
				section('Async', 'async'),
				section('Modul', 'modules'),
				section('Error', 'errors'),
				section('Membaca Kode', 'reading'),
			],
		}),
	],
});
