import type { Metadata } from "next";
import { homeDescription, site, siteName } from "./site";

const image = site + "/study-guide.jpg";
const siteId = site + "/#website";

export function pageMetadata(path: string, heading: string, description: string, article = false): Metadata {
  const title = heading + " | " + siteName;
  description = description.replace(/\s+/g, " ").trim();
  if (description.length > 150) description = Array.from(description).slice(0, 148).join("") + "…";
  const url = site + path;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      types: { "application/rss+xml": [{ url: site + "/feed.xml", title: "RSS 订阅" }] },
    },
    openGraph: {
      title, description, url, siteName, locale: "zh_CN", type: article ? "article" : "website",
      images: [{ url: image, width: 1420, height: 708, alt: siteName }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

type Entry = { title: string; slug: string };

export function Schema({ graph }: { graph: object[] }) {
  const data = JSON.stringify({ "@context": "https://schema.org", "@graph": graph })
    .replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: data }} />;
}

export function siteSchema() {
  return {
    "@type": "WebSite", "@id": siteId, url: site + "/", name: siteName,
    inLanguage: "zh-CN", description: homeDescription,
    publisher: {
      "@type": ["Project", "Organization"], "@id": site + "/#project",
      name: siteName, url: site + "/", description: "由追马维护的独立软考备考资料项目。",
      member: { "@type": "Person", name: "追马", alternateName: "zhuima", url: "https://github.com/zhuima" },
    },
  };
}

export function pageSchema(path: string, name: string, description: string, type = "WebPage") {
  return {
    "@type": type, "@id": site + path + "#page", url: site + path,
    name, description, inLanguage: "zh-CN", isPartOf: { "@id": siteId },
  };
}

type PageInfo = {
  path: string;
  title: string;
  description: string;
  parent?: Entry;
  entries?: Entry[];
  date?: string;
  resourceUrl?: string;
};

export function PageSchema({ path, title, description, parent, entries, date, resourceUrl }: PageInfo) {
  const url = site + path;
  const crumbs = [
    { title: "首页", slug: "/" },
    ...(parent ? [parent] : []),
    { title, slug: path },
  ];
  const breadcrumb = {
    "@type": "BreadcrumbList", "@id": url + "#breadcrumb",
    itemListElement: crumbs.map((item, index) => ({
      "@type": "ListItem", position: index + 1, name: item.title, item: site + item.slug,
    })),
  };
  const page = {
    ...pageSchema(path, title, description, entries ? "CollectionPage" : "WebPage"),
    breadcrumb: { "@id": breadcrumb["@id"] },
  };
  const entity = entries ? {
    "@type": "ItemList", "@id": url + "#list", numberOfItems: entries.length,
    itemListElement: entries.map((item, i) => ({
      "@type": "ListItem", position: i + 1, name: item.title, url: site + item.slug,
    })),
  } : parent ? {
    "@type": resourceUrl ? "LearningResource" : "Article", "@id": url + "#content",
    name: title, headline: title, description, url, inLanguage: "zh-CN",
    mainEntityOfPage: { "@id": page["@id"] },
    ...(date && { datePublished: date.slice(0, 10) }),
    ...(resourceUrl && { isBasedOn: resourceUrl, learningResourceType: "视频课程介绍" }),
  } : null;
  const graph: object[] = [siteSchema(), breadcrumb];
  if (entity) graph.push(entity);
  graph.push({ ...page, ...(entity && { mainEntity: { "@id": entity["@id"] } }) });
  return <Schema graph={graph} />;
}
