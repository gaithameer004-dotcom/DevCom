import test from 'node:test';
import assert from 'node:assert/strict';
import { withBase, toAbsoluteUrl } from '../src/lib/url.ts';
import { getReadingTime } from '../src/lib/readingTime.ts';

test('withBase handles root base correctly', () => {
  assert.equal(withBase('/', '/'), '/');
  assert.equal(withBase('/projects/', '/'), '/projects/');
  assert.equal(withBase('projects/', '/'), '/projects/');
  assert.equal(withBase('/members/#deniz-kaya', '/'), '/members/#deniz-kaya');
  assert.equal(withBase('https://github.com/org', '/'), 'https://github.com/org');
  assert.equal(withBase('mailto:hello@forgeline.dev', '/'), 'mailto:hello@forgeline.dev');
  assert.equal(withBase('#top', '/'), '#top');
});

test('withBase handles subpath base without double-prefixing', () => {
  assert.equal(withBase('/', '/DevCom/'), '/DevCom/');
  assert.equal(withBase('/', '/DevCom'), '/DevCom/');
  assert.equal(withBase('/projects/', '/DevCom/'), '/DevCom/projects/');
  assert.equal(withBase('/members/#deniz-kaya', '/DevCom'), '/DevCom/members/#deniz-kaya');
  assert.equal(withBase('/DevCom/_astro/cover.webp', '/DevCom/'), '/DevCom/_astro/cover.webp');
  assert.equal(withBase('/DevCom', '/DevCom/'), '/DevCom');
});

test('toAbsoluteUrl produces canonical and OG URLs cleanly', () => {
  const site = 'https://forgeline-collective.github.io';
  assert.equal(
    toAbsoluteUrl('/og-default.png', site, '/DevCom/'),
    'https://forgeline-collective.github.io/DevCom/og-default.png'
  );
  assert.equal(
    toAbsoluteUrl('/DevCom/_astro/cover.webp', site, '/DevCom/'),
    'https://forgeline-collective.github.io/DevCom/_astro/cover.webp'
  );
  assert.equal(
    toAbsoluteUrl('/updates/launch/', site, '/'),
    'https://forgeline-collective.github.io/updates/launch/'
  );
  assert.equal(
    toAbsoluteUrl('https://cdn.example.com/card.png', site, '/DevCom/'),
    'https://cdn.example.com/card.png'
  );
});

test('getReadingTime handles empty, short, and multi-minute posts', () => {
  assert.equal(getReadingTime(''), '1 min read');
  assert.equal(getReadingTime('# Hello\n\nShort devlog update.'), '1 min read');
  const words350 = Array.from({ length: 350 }, () => 'builder').join(' ');
  assert.equal(getReadingTime(words350), '2 min read');
});
