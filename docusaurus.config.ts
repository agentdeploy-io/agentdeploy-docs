import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const AD_LOGO = 'https://pub-c4e52754ff8f4e3cb52dfc781c45e281.r2.dev/marketplace/landing/logo.png';

const config: Config = {
  title: 'AgentDeploy',
  tagline: 'Build, sell, and deploy AI agents on the edge',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.agentdeploy.io',
  baseUrl: '/',

  onBrokenLinks: 'warn',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'AgentDeploy',
      logo: {
        src: AD_LOGO,
        srcDark: AD_LOGO,
        alt: 'AgentDeploy',
        width: 32,
        height: 32,
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'developerDocs',
          position: 'left',
          label: 'Sellers',
        },
        {
          type: 'docSidebar',
          sidebarId: 'buyerDocs',
          position: 'left',
          label: 'Buyers',
        },
        {
          type: 'docSidebar',
          sidebarId: 'platformDocs',
          position: 'left',
          label: 'Platform',
        },
        {
          href: 'https://github.com/agentdeploy-io',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      logo: {
        src: AD_LOGO,
        srcDark: AD_LOGO,
        alt: 'AgentDeploy',
        width: 40,
        height: 40,
      },
      links: [
        {
          title: 'Documentation',
          items: [
            {label: 'Seller Guide', to: '/docs/sellers/quick-start'},
            {label: 'Core Agents', to: '/docs/sellers/core-agent'},
            {label: 'SDK Reference', to: '/docs/buyers/sdk-reference'},
            {label: 'Security', to: '/docs/platform/security-scanning'},
          ],
        },
        {
          title: 'Platform',
          items: [
            {label: 'Pricing', href: 'https://agentdeploy.io/pricing'},
            {label: 'Marketplace', href: 'https://agentdeploy.io/marketplace'},
            {label: 'Dashboard', href: 'https://agentdeploy.io/dashboard'},
          ],
        },
        {
          title: 'More',
          items: [
            {label: 'GitHub', href: 'https://github.com/agentdeploy'},
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} AgentDeploy. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json', 'yaml', 'diff', 'docker'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
