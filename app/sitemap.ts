import { allDocs, allGuides, allVideos } from "contentlayer/generated";
import { site } from "@/lib/site";

export default function sitemap() {
  const paths = [
    "/", "/countdown", "/guides", "/videos",
    ...allDocs.filter(doc => doc.published).map(doc => doc.slug),
    ...allGuides.filter(guide => guide.published).map(guide => guide.slug),
    ...allVideos.map(video => video.slug),
  ];
  // The MDX dates describe publication, not the last meaningful change.
  return Array.from(new Set(paths), path => ({
    url: site + path,
    ...(["/", "/countdown", "/docs/low-level", "/docs/mid-level"].includes(path) && { lastModified: "2026-12-23" }),
  }));
}
