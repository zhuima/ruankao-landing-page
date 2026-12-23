// Run against a local production build or pass a deployed origin as the first argument.
import assert from "node:assert/strict";

const base = new URL(process.argv[2] || "http://127.0.0.1:3211");
const origin = "https://ruankao.eu.org";
const ad = "https://www.gamsgo.com/share/5zGER";

async function read(path, status = 200) {
  const url = new URL(path, base);
  assert.equal(url.origin, base.origin);
  const response = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(20000) });
  assert.equal(response.status, status, path);
  return response.text();
}

const xml = await read("/sitemap.xml");
const paths = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => {
  assert.equal(new URL(url).origin, origin);
  return new URL(url).pathname;
});
assert.equal(paths.length, new Set(paths).size);
assert(paths.length >= 51);
for (const path of ["/", "/docs", "/guides", "/videos", "/countdown"]) assert(paths.includes(path));
assert((await read("/robots.txt")).includes(origin + "/sitemap.xml"));
const llms = await read("/llms.txt");
const feed = await read("/feed.xml");
const titles = new Set();
const descriptions = new Set();
const jobs = [...paths];
async function worker() {
  while (jobs.length) {
    const path = jobs.shift();
    const html = await read(path);
    const markup = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
    assert.equal(markup.match(/<h1\b/g)?.length, 1, path);
    assert(markup.includes('rel="canonical" href="' + origin + path + '"'), path);
    assert(markup.includes('property="og:url" content="' + origin + path + '"'), path);
    for (const property of ["og:image", "og:description", "og:type", "twitter:card", "twitter:image"]) {
      assert(markup.includes('="' + property + '"'), path + " " + property);
    }
    const title = markup.match(/<title>(.+?)<\/title>/)?.[1];
    const description = markup.match(/name="description" content="([^"]+)"/)?.[1];
    assert(title && !titles.has(title), path);
    assert(description && !descriptions.has(description), path);
    titles.add(title);
    descriptions.add(description);
    const graph = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(([, body]) => JSON.parse(body)["@graph"]);
    assert(graph.some(entity => entity["@type"] === "WebSite"), path);
    assert(graph.some(entity => entity.url === origin + path), path);
    if (path === "/countdown") {
      assert(markup.includes('role="timer"'), "Countdown must be present in the first response");
      for (const unit of ["天", "小时", "分钟", "秒"]) {
        assert(markup.includes('data-unit="' + unit + '"'), "Missing countdown field " + unit);
      }
      assert(markup.includes('id="exam-settings" hidden'), "Time settings must be optional");
      assert(!markup.includes('id="exam-time"'), "Do not require input to start the clock");
    }
    if (path === "/") {
      const qa = graph.find(entity => entity["@type"] === "FAQPage");
      assert(qa && qa.mainEntity.length >= 4);
      for (const question of qa.mainEntity) {
        assert(markup.includes(question.name));
        assert(markup.includes(question.acceptedAnswer.text));
      }
    } else {
      assert(graph.some(entity => entity["@type"] === "BreadcrumbList"), path);
      assert(llms.includes(origin + path + ")"), path);
    }
    if (!["/", "/guides", "/videos", "/countdown"].includes(path)) assert(feed.includes(origin + path), path);
    for (const [, href] of markup.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const link = new URL(href, origin + path);
      if (link.origin !== origin || !/^\/(docs|guides|videos)(\/|$)/.test(link.pathname)) continue;
      assert(paths.includes(link.pathname), path + " links to an unknown resource " + link.pathname);
    }
    const ads = (markup.match(/<a\b[^>]+>/g) || []).filter(tag => tag.includes('href="' + ad + '"'));
    assert.equal(ads.length, path === "/" ? 3 : 2, path);
    assert(ads.every(tag => tag.includes("sponsored nofollow")), path);
    assert(markup.includes("2027年度上半年") && markup.includes("推广"), path);
    assert(!/xiaobaot\.best|小报童专栏甄选|2025年度上半年|2024\/11\/09|返佣|佣金/.test(markup), path);
  }
}
await Promise.all([worker(), worker(), worker()]);
for (const path of ["/docs/no-such-entry", "/guides/no-such-entry", "/videos/no-such-entry"]) {
  assert((await read(path, 404)).includes("noindex"), path);
}
console.log("Passed", paths.length, "pages plus robots, sitemap, RSS, llms.txt and 404 checks.");
