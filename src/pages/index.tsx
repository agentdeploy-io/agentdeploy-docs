import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const CORE_LOGO = 'https://pub-c4e52754ff8f4e3cb52dfc781c45e281.r2.dev/marketplace/landing/agent-deploy-logo-core.png';
const EDGE_LOGO = 'https://pub-c4e52754ff8f4e3cb52dfc781c45e281.r2.dev/marketplace/landing/agent-deploy-logo-edge.png';
const MAIN_LOGO = 'https://pub-c4e52754ff8f4e3cb52dfc781c45e281.r2.dev/marketplace/landing/logo.png';


function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <div className={styles.logoWrapper}>
          <img
            src={MAIN_LOGO}
            alt="AgentDeploy"
            className={styles.heroLogo}
          />
        </div>
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/sellers/quick-start">
            Seller Quick Start
          </Link>
          <Link
            className="button button--secondary button--lg"
            to="/docs/buyers/introduction">
            Buyer Guide
          </Link>
        </div>
      </div>
    </header>
  );
}

function FeatureCard({
  title,
  description,
  link,
  linkLabel,
  logo,
}: {
  title: string;
  description: string;
  link: string;
  linkLabel: string;
  logo?: string;
}) {
  return (
    <div className={styles.featureCard}>
      {logo && (
        <div className={styles.cardLogoWrapper}>
          <img src={logo} alt={title} className={styles.cardLogo} />
        </div>
      )}
      <h2 className={styles.cardTitle}>{title}</h2>
      <p className={styles.cardDescription}>{description}</p>
      <Link to={link} className={styles.cardLink}>
        {linkLabel} →
      </Link>
    </div>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`${siteConfig.title} Documentation`}
      description="Build, sell, and deploy AI agents on the edge">
      <HomepageHeader />
      <main>
        <div className="container" style={{ padding: '4rem 0' }}>
          <div className={styles.featuresGrid}>
            <FeatureCard
              title="Sellers"
              logo={CORE_LOGO}
              description="Build AI agents in your GitHub repo, pass security scanning, and sell on the marketplace. Earn 70% on template sales plus recurring hosting revenue."
              link="/docs/sellers/introduction"
              linkLabel="Get Started"
            />
            <FeatureCard
              title="Buyers"
              logo={EDGE_LOGO}
              description="Discover, purchase, and deploy AI agents to Cloudflare's global edge network. No servers to manage — just configure your API key and go."
              link="/docs/buyers/introduction"
              linkLabel="Learn More"
            />
            <FeatureCard
              title="Platform"
              description="Understand the security model, edge runtime, and pricing behind AgentDeploy."
              link="/docs/platform/security-scanning"
              linkLabel="Security"
            />
          </div>
        </div>
      </main>
    </Layout>
  );
}
