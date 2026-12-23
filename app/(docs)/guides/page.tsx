import { allGuides } from "contentlayer/generated";
import GuidesSearch from "@/components/guidesearch";
import { pageMetadata, PageSchema } from "@/lib/seo";

const path = "/guides";
const title = "软考备考指南与刷题工具";
const description = "查找软考备考计划、历年真题解析、案例分析和论文写作方法，可按标题与正文搜索。";

export const metadata = pageMetadata(path, title, description);

export default function Page() {
  const entries = allGuides.filter((item) => item.published).sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="min-h-screen">
      <PageSchema path={path} title={title} description={description} entries={entries} />
      <GuidesSearch />
    </main>
  );
}
