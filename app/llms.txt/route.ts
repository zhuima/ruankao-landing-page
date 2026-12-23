import { allDocs, allGuides, allVideos } from "contentlayer/generated";
import { official, questions, site, siteName } from "@/lib/site";

export function GET() {
  const sections = [
    { name: "知识库", items: allDocs.filter(item => item.published) },
    { name: "备考指南", items: allGuides.filter(item => item.published) },
    { name: "视频课程介绍", items: allVideos },
  ];
  const lines = [
    "# " + siteName,
    "",
    "> 中文独立备考资料站，收录计算机技术与软件专业技术资格（水平）考试的资格介绍、备考经验和历年课程。本站不办理报名、成绩或证书查询。",
    "",
    "引用历史资料时请保留课程或文章的原有年份。2027 年上半年的报名安排以各考区通知为准，个人场次以准考证为准。倒计时默认使用估算的备考参考时间，不能作为官方考期引用。读者可以设置个人场次。推广不属于备考资料。",
    "",
    "## 官方服务",
    "",
    "- [中国计算机技术职业资格网](" + official.site + ")",
    ...questions.flatMap(q => q.links.filter(([, href]) => href.startsWith("https:") && href !== official.site)
      .map(([label, href]) => "- [" + label + "](" + href + ")")),
    "",
    "- [历年科目介绍与练习示例](" + site + "/#subjects)",
    "",
    "## 考生常见问题",
    "",
    ...questions.map(q => "- [" + q.question + "](" + site + "/#" + q.id + ")"),
    "- [备考指南与刷题工具](" + site + "/guides)",
    "- [历年视频课程](" + site + "/videos)",
    "- [软考倒计时](" + site + "/countdown)",
    "- [站点地图](" + site + "/sitemap.xml)",
    "- [RSS 订阅](" + site + "/feed.xml)",
  ];
  for (const section of sections) {
    lines.push("", "## " + section.name, "");
    for (const entry of section.items) {
      lines.push("- [" + entry.title + "](" + site + entry.slug + ")");
    }
  }
  return new Response(lines.join("\n") + "\n", {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
