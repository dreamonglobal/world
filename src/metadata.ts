import { campaigns } from './campaigns';
import type { Post } from './types/post';

export const origin = 'https://dreamon.world';

interface Page {
  title: string;
  description: string;
  image?: string;
  article?: Post;
}

const organization = {
  '@type': 'NGO',
  name: 'Dream On World',
  alternateName: 'Dream On: Global',
  url: origin,
  logo: origin + '/android-chrome-512x512.png',
  foundingDate: '2016',
  email: 'board@dreamon.world',
};

export function sitePages(posts: Post[]) {
  const pages = new Map<string, Page>([
    [
      '/',
      {
        title: 'Dream On World | Christian Missions and Outreach',
        description:
          'Meet the team behind Dream On World. Explore Christian mission trips, outreach with local churches and water well projects in Pakistan.',
      },
    ],
    [
      '/missions',
      {
        title: 'Mission Trips | Dream On World',
        description:
          'Find trip dates and applications, ask about joining a Dream On team and read stories from our work alongside churches in Honduras and Pakistan.',
        image: '/images/intro-2.webp',
      },
    ],
    [
      '/campaigns',
      {
        title: 'Outreach Campaigns and Progress | Dream On World',
        description:
          'Follow Dream On World’s progress toward building churches, reaching people through the Gospel and providing clean water in Pakistan.',
      },
    ],
    [
      '/donate',
      {
        title: 'Donate to Dream On World | One-Time and Monthly Gifts',
        description:
          'Support mission trips, local outreach and international evangelism through Dream On World. Give once, give monthly or send a check by mail.',
      },
    ],
    [
      '/contact',
      {
        title: 'Contact Dream On World | Trips, Giving and Partnerships',
        description:
          'Ask about joining a mission trip, supporting a campaign or working with Dream On World. Send a message to the team or reach our board directly.',
      },
    ],
    [
      '/blog',
      {
        title: 'Mission Trip Stories and Updates | Dream On World',
        description:
          'Read first-hand accounts from Dream On World teams serving churches and communities in Pakistan, Brazil, Honduras and Guatemala.',
        image: posts[0]?.image,
      },
    ],
  ]);
  for (const item of campaigns) {
    pages.set('/campaigns/' + item.slug, {
      title: item.title + ' | Dream On World Campaigns',
      description: item.description + ' See our progress and how you can help.',
      image: item.image,
    });
  }
  for (const post of posts) {
    pages.set('/blog/' + post.slug, {
      title: post.title + ' | Dream On World',
      description: post.summary,
      article: post,
      image: post.image,
    });
  }
  return pages;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// The initial response and client-side navigation use the same canonical and sharing data.
export function pageHead(path: string, page?: Page) {
  if (!page)
    return '<title data-page>Page not found | Dream On World</title><meta data-page name="robots" content="noindex">';
  const url = origin + path;
  const image = origin + (page.image ?? '/images/outreach.webp');
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const schema = page.article
    ? {
        '@type': 'BlogPosting',
        headline: page.article.title,
        datePublished: page.article.date,
        description: page.description,
        author: organization,
        publisher: organization,
        image,
        url,
      }
    : path === '/'
      ? organization
      : null;

  return `<title data-page>${title}</title>
    <meta data-page name="description" content="${description}">
    <link data-page rel="canonical" href="${escapeHtml(url)}">
    <meta data-page property="og:type" content="${page.article ? 'article' : 'website'}">
    <meta data-page property="og:url" content="${escapeHtml(url)}">
    <meta data-page property="og:title" content="${title}">
    <meta data-page property="og:description" content="${description}">
    <meta data-page property="og:image" content="${escapeHtml(image)}">
    <meta data-page name="twitter:card" content="summary_large_image">
    ${schema ? `<script data-page type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...schema }).replace(/</g, '\\u003c')}</script>` : ''}`;
}
