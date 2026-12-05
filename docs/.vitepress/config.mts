import { defineConfig } from 'vitepress'

const chapters = [
  ['00-computation-model', '0 · Reactive Computation Model'],
  ['01-method', '1 · First Principles Thinking'],
  ['02-values', '2 · Values, Time and Computation'],
  ['03-functions', '3 · Functional Programming'],
  ['04-state', '4 · Events, Actions and State'],
  ['05-machines', '5 · State Machines'],
  ['06-protocol', '6 · Communication Protocols'],
  ['07-signals', '7 · Signal Processing']
] as const

export default defineConfig({
  lang: 'en-US',
  title: 'RxJS — From First Principles',
  description: 'Discover the computational principles that make reactive programming necessary.',
  base: process.env.DOCS_BASE || '/rxjs-from-first-principles/',
  cleanUrls: false,
  lastUpdated: true,
  themeConfig: {
    siteTitle: 'RxJS · First Principles',
    nav: [
      { text: 'Course', link: '/guide/00-computation-model' },
      { text: 'Synthesis', link: '/guide/09-synthesis' },
      { text: 'RxJS Bridge', link: '/guide/10-rxjs-bridge' }
    ],
    sidebar: [
      { text: 'The journey', items: chapters.map(([slug, text]) => ({ text, link: '/guide/' + slug })) },
      { text: 'Next and synthesis', items: [
        { text: '8 · Control Theory (preview)', link: '/guide/08-control' },
        { text: 'Foundations Architecture', link: '/guide/09-synthesis' },
        { text: 'Bridge to RxJS', link: '/guide/10-rxjs-bridge' },
        { text: 'Glossary', link: '/guide/glossary' }
      ] }
    ],
    search: { provider: 'local' },
    outline: { level: [2, 3] },
    socialLinks: [{ icon: 'github', link: 'https://github.com/hansschenker/rxjs-from-first-principles' }],
    editLink: { pattern: 'https://github.com/hansschenker/rxjs-from-first-principles/edit/main/docs/:path' },
    footer: {
      message: 'Understand the problem. Discover the principle. Derive the architecture.',
      copyright: 'Hans Schenker · AI co-author: ChatGPT (GPT-6.2, OpenAI)'
    }
  }
})
