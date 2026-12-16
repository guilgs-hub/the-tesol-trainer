/* The newest piece on the Substack, for the card on the home page.
   Substack's RSS sends no CORS headers, so the browser cannot read it
   directly. This fetches it server side and hands back a small JSON.
   The CDN holds the answer for ten minutes and will serve a stale copy
   while it refreshes, so a new post appears quickly and a busy day still
   costs only a few dozen invocations. */

const FEED = 'https://thetesoltrainer.substack.com/feed';

/* Substack sends curly quotes, dashes and the rest as numeric entities, so a
   handful of named ones is not enough: a title with an apostrophe would reach
   the card as "You&#8217;ve". Numbers first, then names, and &amp; last of all,
   or an encoded entity would be decoded twice. */
const NAMED = {
  lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  rsquo: '\u2019', lsquo: '\u2018', rdquo: '\u201D', ldquo: '\u201C',
  hellip: '\u2026', mdash: '\u2014', ndash: '\u2013', middot: '\u00B7', eacute: '\u00E9'
};

function decode(s) {
  return String(s)
    .replace(/&#x([0-9a-f]+);/gi, function (_, h) { return String.fromCodePoint(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (_, d) { return String.fromCodePoint(parseInt(d, 10)); })
    .replace(/&([a-z]+);/gi, function (whole, name) {
      const hit = NAMED[name.toLowerCase()];
      return hit === undefined ? whole : hit;
    })
    .replace(/&amp;/g, '&');
}

function firstTag(xml, tag) {
  const m = xml.match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>'));
  if (!m) return '';
  return decode(
    m[1].replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '')
  ).trim();
}

function strip(html, max) {
  const t = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, '') + '…' : t;
}

exports.handler = async function () {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'public, max-age=0, s-maxage=600, stale-while-revalidate=1800',
    'Access-Control-Allow-Origin': '*'
  };
  try {
    const res = await fetch(FEED, { headers: { 'User-Agent': 'the-tesol-trainer/1.0' } });
    if (!res.ok) throw new Error('feed ' + res.status);
    const xml = await res.text();

    const i = xml.indexOf('<item');
    if (i === -1) return { statusCode: 200, headers, body: JSON.stringify({ post: null }) };
    const item = xml.slice(i, xml.indexOf('</item>', i));

    const title = firstTag(item, 'title');
    const link = firstTag(item, 'link');
    const date = firstTag(item, 'pubDate');
    const blurb = strip(firstTag(item, 'description'), 150);

    return {
      statusCode: 200, headers,
      body: JSON.stringify({ post: title ? { title, link, date, blurb } : null })
    };
  } catch (err) {
    return { statusCode: 200, headers, body: JSON.stringify({ post: null, error: String(err.message || err) }) };
  }
};
