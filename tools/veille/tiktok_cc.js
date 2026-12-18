// Tendances TikTok (Creative Center, pages publiques) : hashtags et sons populaires d'un pays.
// Usage : node tiktok_cc.js FR
const { chromium } = require('playwright');
(async () => {
  const cc = process.argv[2] || 'FR';
  const b = await chromium.launch();
  const p = await b.newPage();
  const out = {};
  for (const [k, url] of [
    ['hashtags', `https://ads.tiktok.com/business/creativecenter/inspiration/popular/hashtag/pc/fr?countryCode=${cc}&period=7`],
    ['sons', `https://ads.tiktok.com/business/creativecenter/inspiration/popular/music/pc/fr?countryCode=${cc}&period=7`],
  ]) {
    const got = [];
    p.on('response', async (r) => {
      if (/popular_trend\/(hashtag|sound)\/list/.test(r.url())) { try { got.push(await r.json()); } catch {} }
    });
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    await p.waitForTimeout(3000);
    const list = got.flatMap((j) => (j.data && (j.data.list || j.data.sound_list)) || []);
    out[k] = list.map((x) => x.hashtag_name ? { nom: '#' + x.hashtag_name, posts: x.publish_cnt, vues: x.video_views, rang: x.rank, secteur: x.industry_info && x.industry_info.value }
                                            : { titre: x.title, auteur: x.author, rang: x.rank });
    if (!list.length) out[k + '_texte'] = (await p.innerText('body')).slice(0, 1500);
    p.removeAllListeners('response');
  }
  console.log(JSON.stringify(out, null, 1));
  await b.close();
})();
