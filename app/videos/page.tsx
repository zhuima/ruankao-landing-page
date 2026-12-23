import { allVideos } from "contentlayer/generated";
import VideoSearch from "@/components/videosearch";
import { pageMetadata, PageSchema } from "@/lib/seo";

const path = "/videos";
const title = "软考视频教程与历年课程";
const description = "按讲师和科目筛选软考视频，查看网络工程师、系统架构设计师、信息系统项目管理师等历年课程与原始资源链接。";

export const metadata = pageMetadata(path, title, description);

export default function Page() {
  const entries = [...allVideos].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="min-h-screen">
      <PageSchema path={path} title={title} description={description} entries={entries} />
      <VideoSearch />
    </main>
  );
}
