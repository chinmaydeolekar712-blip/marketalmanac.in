export const site = {
  name: 'Market Almanac',
  url: 'https://marketalmanac.in',
  phone: '+91 9892491758',
  phoneHref: 'tel:+919892491758',
  email: 'dripp.co.in@gmail.com',
  emailHref: 'mailto:dripp.co.in@gmail.com',
  description:
    'A curated, subject-wise directory of stock-market learning videos and playlists on YouTube.',
} as const;

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'Market Study', href: '/market-study/' },
  { label: 'Search', href: '/search/' },
] as const;

export const footerNav = [
  { label: 'Home', href: '/' },
  { label: 'Market Study', href: '/market-study/' },
  { label: 'Search', href: '/search/' },
  { label: 'FAQ', href: '/#faq' },
] as const;

export const legalNav = [
  { label: 'Privacy Policy', href: '/privacy/' },
  { label: 'Terms and Conditions', href: '/terms/' },
  { label: 'Contact Us', href: '/contact/' },
] as const;

export const faqGroups = [
  {
    title: 'Using Market Almanac',
    items: [
      {
        question: 'What is Market Almanac?',
        answer:
          'Market Almanac is a static, free-to-use directory that organises curated stock-market learning videos and playlists into subjects, topics and resources. It does not host the videos; every card links to the original YouTube URL.',
      },
      {
        question: 'How do I find a resource?',
        answer:
          'Start with Market Study and choose a subject, then open a topic. You can also use Search to look across subjects, topics and resource titles. Search runs locally in the browser after the static site is built.',
      },
      {
        question: 'Do I need an account?',
        answer:
          'No. There is no sign-up, login, payment or personal dashboard. Market Almanac is a read-only resource directory.',
      },
    ],
  },
  {
    title: 'Content and language',
    items: [
      {
        question: 'Are the resources created by Market Almanac?',
        answer:
          'No. The resources are curated links to videos and playlists published by their respective educators on YouTube. Market Almanac only organises the links and does not claim authorship of the content.',
      },
      {
        question: 'How are English and Hindi resources handled?',
        answer:
          'Where the source content explicitly separated English and Hindi, those sections are preserved with a language label. Where no separation was provided, resources remain together under the original topic heading. No language is guessed.',
      },
      {
        question: 'Why do some resources say Video 01 or Playlist 01?',
        answer:
          'Some source entries contain a link without an individual title. Neutral labels are used so that nothing is invented, while the original URL and ordering are preserved.',
      },
    ],
  },
  {
    title: 'Trust and contact',
    items: [
      {
        question: 'Is Market Almanac financial advice?',
        answer:
          'No. It is an educational directory of learning resources. Markets carry risk, and you should make your own decisions or consult a qualified adviser before investing or trading.',
      },
      {
        question: 'How can I report a broken link or suggest a resource?',
        answer:
          'Email dripp.co.in@gmail.com or call +91 9892491758. You can also use the contact page linked in the footer.',
      },
    ],
  },
] as const;

export const homeArticle = {
  title: 'About Market Almanac',
  paragraphs: [
    'Market Almanac is a carefully organised directory of stock-market learning resources. It brings together curated YouTube videos and playlists and arranges them in a simple hierarchy: subject, topic and resource. The idea is straightforward. Instead of keeping dozens of scattered links in notes, bookmarks or chat messages, you can open one page and move from a broad area of study to a specific concept without losing your place. The website is static, fast and designed to be readable on a phone, tablet or desktop.',
    'Learning the markets is difficult enough without having to search for the right material. A beginner may start with the basics of the stock market, then move to futures, options, technical analysis, fundamental analysis, mutual funds and risk management. Each of those areas contains many smaller ideas. Candlestick patterns, support and resistance, chart patterns, indicators, option Greeks, volatility, valuation and portfolio thinking all deserve their own place. Market Almanac gives each idea a topic page, so the learning path feels visible rather than overwhelming.',
    'The directory currently covers six subjects. Basics of all introduces the core building blocks, including stock market fundamentals, futures, technical analysis, options trading, mutual fund investing and fundamental analysis. Fundamental analysis goes deeper into full beginner-to-advanced study, investing styles, intrinsic valuation, margin of safety and sectoral analysis. Technical analysis covers market structure, candlestick patterns, support and resistance, chart patterns, trading indicators, intraday strategies and swing trading. Option trading includes language-grouped introductory material, option Greeks, volatility, option chain analysis, India VIX and option strategies. Futures trading and risk management with trading psychology complete the set.',
    'Every resource card keeps the original YouTube link clickable. Individual videos use their extracted video ID to display a thumbnail, while playlists use the first video thumbnail when it can be reliably resolved. Playlist IDs are never mistaken for video IDs. If a thumbnail cannot be resolved, a simple designed playlist placeholder is shown instead. This small detail matters because it helps you recognise a resource before opening it, especially when a topic contains many links from different educators.',
    'Language is handled with care. In the source material, some sections were explicitly organised as English and Hindi. Those sections remain separated here, with the original language shown on the cards. In topics where no language separation was provided, all resources stay together under the original topic heading. Market Almanac does not invent an “Unverified” category and does not guess a language label for a resource. This keeps the directory faithful to the curated source while still making it easier to browse.',
    'Educator collections and playlists are also preserved. Where the source grouped videos under a name such as a marketfeed basics set, an investing style, a swing-trading educator or a named concept collection, that grouping appears as a small label above the resource title. Individual titles from the source are kept. Where the source gave no individual title, a neutral label such as Video 01 or Playlist 01 is used. Nothing is renamed to sound more authoritative than the original entry.',
    'Search is intentionally lightweight. Pagefind builds a small static index when the site is deployed, and the search page loads it only when needed. That means you can look for a subject, topic or resource title without a database or a backend. The search box also accepts a query from the URL, so a search result can be shared or bookmarked. Around this, the site uses ordinary links and semantic HTML, which makes it friendly to browsers, assistive technology and search engines.',
    'The design is deliberately restrained. Helvetica is used across the whole site for a clean, neutral reading experience. Strong typography, generous spacing, clear borders and a consistent grid do most of the visual work. Cards, topic lists and sidebar navigation are reused across pages, so once you understand one part of Market Almanac, the rest feels familiar. Light and dark preferences are respected automatically.',
    'Market Almanac is educational, not financial advice. It does not recommend stocks, predict returns or replace professional guidance. The resources are starting points for learning, and the views expressed in any linked video belong to their respective creators. You should evaluate the material critically, cross-check important ideas and make your own decisions. Trading and investing involve risk, including the possibility of loss.',
    'This site does not ask you to create an account, submit a form or make a payment. It is built as static files and hosted on Vercel, so it stays simple to maintain and quick to load. Standard technical request logs may be handled by the hosting provider, but Market Almanac itself does not run analytics, advertising pixels or a user database. The privacy and terms pages in the footer explain the boundaries more clearly.',
    'To use the site, open Market Study, choose a subject and work through its topics in the order that suits you. Use the language labels when you want a specific kind of explanation, use the educator labels when you want to follow one teaching style, and use Search when you remember only part of a title. If you find a broken link, a missing topic or a resource that needs correction, contact the site using the details in the footer. Market Almanac is meant to be a living study map, shaped by careful curation rather than endless noise.',
  ],
} as const;
