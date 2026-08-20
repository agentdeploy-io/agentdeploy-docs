import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  developerDocs: [
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'sellers/introduction',
        'sellers/quick-start',
        'sellers/edge-sdk-guide',
        'sellers/cli-guide',
        'sellers/github-workflow',
      ],
    },
    {
      type: 'category',
      label: 'Building Edge Agents',
      items: [
        'sellers/worker-contract',
        'sellers/single-agent',
        'sellers/multi-agent',
        'sellers/secret-manifest',
      ],
    },
    {
      type: 'category',
      label: 'Building Core Agents',
      items: [
        'sellers/core-agent',
      ],
    },
    {
      type: 'category',
      label: 'Publishing & Selling',
      items: [
        'sellers/creating-template',
        'sellers/scanning-process',
        'sellers/publishing',
        'sellers/revshare',
      ],
    },
  ],

  buyerDocs: [
    {
      type: 'category',
      label: 'Buyer Guide',
      items: [
        'buyers/introduction',
        'buyers/deploying-agents',
        'buyers/managing-deployments',
        'buyers/sdk-reference',
      ],
    },
  ],

  platformDocs: [
    {
      type: 'category',
      label: 'Platform',
      items: [
        'platform/security-scanning',
        'platform/edge-runtime',
        'platform/pricing-tiers',
      ],
    },
  ],
};

export default sidebars;
