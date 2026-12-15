/* The newest piece on the Substack, for the card on the home page.
   Substack's RSS sends no CORS headers, so the browser cannot read it
   directly. This fetches it server side and hands back a small JSON.
   The CDN holds the answer for half an hour, so a busy day still costs
   only a couple of dozen invocations. */

const FEED = 'https://thetesoltrainer.substack.com/feed';

function firstTag(xml, tag) {
  const m = xml.match(new RegExp('<' + tag + '[^>]*>([\\s\\S]*?)</' + tag + '>'));
  if (!m) return '';
  return m[1]
    .replace(/^\s*<!\[CDATA\[/, '').replace(/\]\]>\s*$/, '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/&amp;/g, '&')
    .trim();
}

function strip(html, max) {
  const t = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max).replace(/\s+\S*$/, '') + '…' : t;
}

exports.handler = async function () {
  const headers = {
    'Content-Type': 'application/json',
    'Cache-Control': 'public, max-age=0, s-maxage=1800',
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
