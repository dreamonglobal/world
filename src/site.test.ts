import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { campaigns, progress } from './campaigns';
import { origin, pageHead, sitePages } from './metadata';
import { giftAmount, monthlyPlans } from './utils/gifts';

describe('public content', () => {
  const pages = sitePages(__POSTS__);

  it('keeps archived links, images and campaign destinations reachable', () => {
    for (const post of __POSTS__) {
      expect(pages.has('/blog/' + post.slug)).toBe(true);
      for (const [, image, href] of post.content.matchAll(/(!?)\[[^\]]*\]\(([^)]+)\)/g)) {
        if (image) expect(existsSync('public' + href), href).toBe(true);
        else if (!href.startsWith('https://')) expect(pages.has(href), href).toBe(true);
      }
    }
    for (const campaign of campaigns) {
      expect(pages.has('/campaigns/' + campaign.slug)).toBe(true);
      expect(pages.has(campaign.related)).toBe(true);
    }
  });

  it('gives each destination its own title, description, canonical and valid image', () => {
    const items = [...pages.values()];
    expect(new Set(items.map((item) => item.title)).size).toBe(pages.size);
    expect(new Set(items.map((item) => item.description)).size).toBe(pages.size);
    for (const [path, page] of pages) {
      const head = pageHead(path, page);
      expect(head).toContain(`rel="canonical" href="${origin}${path}"`);
      expect(head).toContain(`property="og:url" content="${origin}${path}"`);
      if (page.image) expect(existsSync('public' + page.image), page.image).toBe(true);
    }
    const missing = pageHead('/missing');
    expect(missing).toContain('noindex');
    expect(missing).not.toContain('canonical');
  });

  it('does not turn titles or summaries into HTML', () => {
    const head = pageHead('/test', { title: 'A & B <test>', description: '"one" <two>' });
    expect(head).toContain('A &amp; B &lt;test&gt;');
    expect(head).toContain('&quot;one&quot; &lt;two&gt;');
  });

  it('computes campaign progress from the counts, retaining fractional percentages', () => {
    expect(progress({ ...campaigns[0], current: 5, goal: 200 })).toBe(2.5);
    expect(progress({ ...campaigns[0], current: 285000, goal: 1000000 })).toBe(28.5);
  });
});

describe('PayPal gift selection', () => {
  it.each(['', '0', '-1', '0.99', '20.125', '1e2', 'NaN', 'Infinity'])('rejects "%s"', (input) => {
    expect(giftAmount(input)).toBeNull();
  });

  it('retains the amount in dollars and cents without rounding', () => {
    expect(giftAmount('1')).toBe('1.00');
    expect(giftAmount('25.3')).toBe('25.30');
    expect(giftAmount('25.34')).toBe('25.34');
  });

  it('only offers the six configured monthly plans with no fallback plan', () => {
    expect([...monthlyPlans.keys()]).toEqual([10, 25, 50, 100, 200, 500]);
    expect(new Set(monthlyPlans.values()).size).toBe(monthlyPlans.size);
    expect(monthlyPlans.get(0)).toBeUndefined();
    expect(monthlyPlans.get(42)).toBeUndefined();
  });
});
