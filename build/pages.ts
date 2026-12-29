import { readFileSync, readdirSync } from 'node:fs';
import matter from 'gray-matter';
import type { Plugin } from 'vite';
import { origin, pageHead, sitePages } from '../src/metadata';
import type { Post } from '../src/types/post';

// Parse Markdown headers once on the build machine instead of shipping Node polyfills.
function readPosts(): Post[] {
  return readdirSync('src/posts')
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const { data, content } = matter(readFileSync('src/posts/' + file, 'utf8'));
      const slug = file.slice(0, -3);
      if (
        !/^[a-z0-9-]+$/.test(slug) ||
        !/^\d{4}-\d\d(-\d\d)?$/.test(data.date) ||
        !data.title ||
        !data.image ||
        !data.summary ||
        !data.category
      ) {
        throw new Error('Invalid story metadata in ' + file);
      }
      return { ...data, slug, content } as Post;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function pagesPlugin(): Plugin {
  let posts: Post[];
  return {
    name: 'dream-on-pages',
    enforce: 'post',
    config() {
      posts = readPosts();
      return { define: { __POSTS__: JSON.stringify(posts) } };
    },
    configureServer(server) {
      server.watcher.on('all', (_, file) => {
        if (file.includes('/src/posts/') && file.endsWith('.md')) void server.restart();
      });
    },
    generateBundle(_, bundle) {
      const home = bundle['index.html'];
      if (home?.type !== 'asset') throw new Error('Missing index.html');
      const template = String(home.source);
      const pages = sitePages(posts);
      const render = (path: string) =>
        template.replace('<title data-page>Dream On World</title>', () =>
          pageHead(path, pages.get(path)),
        );
      home.source = render('/');
      for (const path of pages.keys()) {
        if (path !== '/') {
          this.emitFile({
            type: 'asset',
            fileName: path.slice(1) + '/index.html',
            source: render(path),
          });
        }
      }
      this.emitFile({ type: 'asset', fileName: '404.html', source: render('/404') });
      const urls = [...pages.keys()].map((path) => `  <url><loc>${origin}${path}</loc></url>`);
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>\n`,
      });
    },
  };
}
