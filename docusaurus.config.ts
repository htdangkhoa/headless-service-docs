import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import { ScalarOptions } from '@scalar/docusaurus';
import npm2yarn from 'npm-to-yarn';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const HEADLESS_SERVICE_URL = 'https://headless-service-production.up.railway.app';

const config: Config = {
	title: 'Headless Service',
	tagline: 'Powerful server-side browser automation for modern web development',
	favicon: 'img/favicon.ico',

	// Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
	future: {
		v4: true, // Improve compatibility with the upcoming Docusaurus v4
	},

	// Set the production url of your site here
	url: 'https://your-docusaurus-site.example.com',
	// Set the /<baseUrl>/ pathname under which your site is served
	// For GitHub pages deployment, it is often '/<projectName>/'
	baseUrl: '/',

	// GitHub pages deployment config.
	// If you aren't using GitHub pages, you don't need these.
	organizationName: 'facebook', // Usually your GitHub org/user name.
	projectName: 'docusaurus', // Usually your repo name.

	onBrokenLinks: 'throw',

	// Even if you don't use internationalization, you can use this field to set
	// useful metadata like html lang. For example, if your site is Chinese, you
	// may want to replace "en" with "zh-Hans".
	i18n: {
		defaultLocale: 'en',
		locales: ['en'],
	},

	markdown: {
		mermaid: true,
	},

	presets: [
		[
			'classic',
			{
				docs: {
					sidebarPath: './sidebars.ts',
					// Please change this to your repo.
					// Remove this to remove the "edit this page" links.
					editUrl:
						'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
					remarkPlugins: [
						[
							require('@docusaurus/remark-plugin-npm2yarn'),
							{
								sync: true,
								converters: [
									['yarn', (code) => npm2yarn(code, 'yarn')],
									'pnpm',
								],
							},
						],
					],
				},
				blog: false,
				theme: {
					customCss: './src/css/custom.css',
				},
			} satisfies Preset.Options,
		],
	],

	plugins: [
		[
			'@scalar/docusaurus',
			{
				label: 'API Reference',
				route: '/api-reference',
				showNavLink: true, // optional, default is true
				configuration: {
					url: `${HEADLESS_SERVICE_URL}/docs/swagger.json`,
					proxyUrl: 'https://proxy.scalar.com',
					customCss: `
						.section-container .introduction-section .section-content .section-columns {
							flex-direction: column;
						}
						.section-container .introduction-section .section-content .section-columns .section-column .sticky-cards .introduction-card {
							flex-flow: row wrap;
							gap: 24px;
						}
						.section-container .introduction-section .section-content .section-columns .section-column .sticky-cards .introduction-card .introduction-card-item {
							flex: 1;
						}
					`,
					showToolbar: "never"
				},
			} as ScalarOptions,
		],
	],

	themes: ['@docusaurus/theme-mermaid'],

	themeConfig: {
		// Replace with your project's social card
		image: 'img/docusaurus-social-card.jpg',
		colorMode: {
			respectPrefersColorScheme: true,
		},
		navbar: {
			title: 'Headless Service',
			logo: {
				alt: 'Headless Service Logo',
				src: 'img/logo.svg',
			},
			items: [
				{
					type: 'docSidebar',
					sidebarId: 'documentationSidebar',
					position: 'left',
					label: 'Documentation',
				},
				{
					href: 'https://github.com/facebook/docusaurus',
					label: 'GitHub',
					position: 'right',
				},
			],
		},
		footer: {
			style: 'dark',
			links: [
				{
					title: 'Documentation',
					items: [
						{
							label: 'Introduction',
							to: '/docs/introduction',
						},
						{
							label: 'Features',
							to: '/docs/features',
						},
						{
							label: 'API Reference',
							to: '/api-reference',
						},
					],
				},
				{
					title: 'Features',
					items: [
						{
							label: 'Stealth Mode',
							to: '/docs/features/stealth',
						},
						{
							label: 'Ad Blocking',
							to: '/docs/features/ad-blocking',
						},
						{
							label: 'Live View',
							to: '/docs/features/live-view',
						},
						{
							label: 'Live Inspector',
							to: '/docs/features/live-inspector',
						},
						{
							label: 'Proxy Support',
							to: '/docs/features/proxy-support',
						},
						{
							label: 'Tab Recording',
							to: '/docs/features/tab-recording',
						},
					],
				},
				{
					title: 'Community',
					items: [
						{
							label: 'GitHub',
							href: 'https://github.com/your-org/headless-service',
						},
						{
							label: 'Issues',
							href: 'https://github.com/your-org/headless-service/issues',
						},
					],
				},
			],
			copyright: `Copyright © ${new Date().getFullYear()} Headless Service. Built with Docusaurus.`,
		},
		prism: {
			theme: prismThemes.github,
			darkTheme: prismThemes.dracula,
			additionalLanguages: ['bash', 'csharp'],
		},
	} satisfies Preset.ThemeConfig,

	customFields: {
		HEADLESS_SERVICE_URL,
		HEADLESS_SERVICE_WS_URL: HEADLESS_SERVICE_URL.replace(/^http/, 'ws'),
	}
};

export default config;
