import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
	const { siteConfig } = useDocusaurusContext();
	return (
		<header className={clsx('hero', styles.heroBanner)}>
			<div className="container">
				<Heading as="h1" className="hero__title">
					{siteConfig.title}
				</Heading>
				<p className="hero__subtitle">
					Server-side browser automation for AI agents and applications
				</p>
			</div>
		</header>
	);
}

type CardItemLink = {
	title: string;
	link: string;
};

type CardItem = Pick<CardItemLink, 'title'> & {
	subtitle: string;
	items: CardItemLink[];
};

const CardList: CardItem[] = [
	{
		title: 'Getting Started',
		subtitle: 'Quick setup and basic usage',
		items: [
			{
				title: 'Introduction',
				link: '/docs/introduction',
			},
			{
				title: 'Quick Start',
				link: '/docs/quick-start',
			},
			{
				title: 'Launch Options',
				link: '/docs/launch-options',
			},
		],

	},
	{
		title: 'Automation Frameworks',
		subtitle: 'Connect and automate browsers in the cloud',
		items: [
			{
				title: 'Puppeteer',
				link: '/docs/frameworks/puppeteer',
			},
			{
				title: 'Playwright',
				link: '/docs/frameworks/playwright',
			},
			{
				title: 'Other frameworks',
				link: '/docs/frameworks',
			}
		],
	},
	{
		title: 'Core Features',
		subtitle: 'Powerful automation capabilities',
		items: [
			{
				title: 'Stealth Mode',
				link: '/docs/features/stealth',
			},
			{
				title: 'Ad Blocking',
				link: '/docs/features/ad-blocking',
			},
			{
				title: 'Live View',
				link: '/docs/features/live-view',
			},
			{
				title: 'Live Inspector',
				link: '/docs/features/live-inspector',
			},
			{
				title: 'Proxy Support',
				link: '/docs/features/proxy-support',
			},
			{
				title: 'Tab Recording',
				link: '/docs/features/tab-recording',
			},
		],
	},
	{
		title: 'API Reference',
		subtitle: 'Use browsers with HTTP requests',
		items: [
			{
				title: 'REST APIs',
				link: '/api-reference#tag/rest-apis',
			},
			{
				title: 'WebSocket APIs',
				link: '/api-reference#tag/websocket-apis',
			},
		],
	},
	{
		title: 'Integrations',
		subtitle: 'Connect with popular platforms',
		items: [
			{
				title: 'AI',
				link: '/docs/integrations/ai',
			},
			{
				title: 'Workflow',
				link: '/docs/integrations/workflow',
			},
		],
	},
];

function Card({ title, subtitle, items }: CardItem) {
	return (
		<div className={clsx('card', styles.featureCard)}>
			<div className="card__header">
				<Heading as="h3" className="card__title">
					{title}
				</Heading>
				<p className="card__subtitle">{subtitle}</p>
			</div>
			<div className="card__body">
				<ul className={styles.cardList}>
					{items.map((item, idx) => (
						<li key={idx} className={styles.cardItem}>
							<Link to={item.link} className={styles.cardLink}>
								{item.title}
							</Link>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}

export default function Home(): ReactNode {
	const { siteConfig } = useDocusaurusContext();
	return (
		<Layout
			title={`${siteConfig.title} - Server-side Browser Automation`}
			description="Headless Service provides server-side browser automation without requiring browsers to be installed on client machines. Compatible with Puppeteer, Playwright, and more."
		>
			<HomepageHeader />
			<main className={styles.mainContent}>
				<div className="container">
					<div className={styles.cardGrid}>
						{CardList.map((props, idx) => (
							<Card key={idx} {...props} />
						))}
					</div>
				</div>
			</main>
		</Layout>
	);
}
