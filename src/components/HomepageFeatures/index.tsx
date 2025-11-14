import type { ReactNode } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
	title: string;
	Svg: React.ComponentType<React.ComponentProps<'svg'>>;
	description: ReactNode;
};

const FeatureList: FeatureItem[] = [
	{
		title: 'Stealth Mode',
		Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
		description: (
			<>
				Advanced anti-detection capabilities with realistic browser
				fingerprints. Bypass bot detection systems with basic and advanced
				stealth modes.
			</>
		),
	},
	{
		title: 'Live View',
		Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
		description: (
			<>
				Real-time browser interaction through web interface. Perfect for manual
				interventions like 2FA, CAPTCHA solving, and complex user interactions.
			</>
		),
	},
	{
		title: 'Tab Recording',
		Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
		description: (
			<>
				Capture video recordings of browser sessions with audio support. Create
				tutorials, document processes, and debug applications visually.
			</>
		),
	},
	{
		title: 'Ad Blocking',
		Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
		description: (
			<>
				Built-in ad blocking powered by Ghostery. Improve performance and reduce
				detection risk by blocking ads and tracking scripts.
			</>
		),
	},
	{
		title: 'Proxy Support',
		Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
		description: (
			<>
				Route traffic through third-party proxy servers. Support for HTTP,
				HTTPS, SOCKS4, and SOCKS5 proxies with authentication.
			</>
		),
	},
	{
		title: 'CDP Integration',
		Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
		description: (
			<>
				Full Chrome DevTools Protocol support. Compatible with Puppeteer,
				Playwright, and other automation libraries.
			</>
		),
	},
];

function Feature({ title, Svg, description }: FeatureItem) {
	return (
		<div className={clsx('col col--4')}>
			<div className="text--center">
				<Svg className={styles.featureSvg} role="img" />
			</div>
			<div className="text--center padding-horiz--md">
				<Heading as="h3">{title}</Heading>
				<p>{description}</p>
			</div>
		</div>
	);
}

export default function HomepageFeatures(): ReactNode {
	return (
		<section className={styles.features}>
			<div className="container">
				<div className="row">
					{FeatureList.map((props, idx) => (
						<Feature key={idx} {...props} />
					))}
				</div>
			</div>
		</section>
	);
}
