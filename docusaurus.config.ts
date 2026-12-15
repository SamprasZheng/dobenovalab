import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'DobeNova Lab',
  tagline: '兩隻貓實測 AI 工具，幫你把工作流變簡單',
  // favicon: 'img/favicon.ico',

  url: 'https://SamprasZheng.github.io',
  baseUrl: '/dobenovalab/',

  organizationName: 'SamprasZheng', // GitHub 用戶名稱（僅部署用，不顯示於品牌內容）
  projectName: 'dobenovalab', // GitHub repository 名稱
  deploymentBranch: 'gh-pages', // 確保這行存在

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  i18n: {
    defaultLocale: 'zh-Hant',
    locales: ['zh-Hant'],
  },
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/SamprasZheng/dobenovalab/tree/main/',
        },
        blog: {
          blogSidebarCount: 'ALL',
          showReadingTime: true,
          // postsPerPage: 'ALL',
          editUrl: 'https://github.com/SamprasZheng/dobenovalab/tree/main/',
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',
    navbar: {
      title: 'DobeNova Lab',
      items: [
        {to: '/blog', label: '部落格', position: 'left'},
        {
          to: '/blog/ai-tools-comparison-2026',
          label: '工具對照表',
          position: 'left',
        },
        {to: '/blog/tags', label: '標籤', position: 'right'},
        {
          href: 'https://github.com/SamprasZheng/dobenovalab',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: '內容',
          items: [
            {
              label: '部落格',
              to: '/blog',
            },
            {
              label: 'AI 工具實測對照表',
              to: '/blog/ai-tools-comparison-2026',
            },
          ],
        },
        {
          title: '更多',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/SamprasZheng/dobenovalab',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} DobeNova Lab. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
