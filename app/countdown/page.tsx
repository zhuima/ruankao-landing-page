import CountDown from "@/components/countdown";
import { pageMetadata, PageSchema } from "@/lib/seo";
import "@/components/countdown.css";

const path = "/countdown";
const title = "2027 年上半年软考倒计时";
const description = "打开即可查看距离软考备考参考日还有多少天、小时、分钟和秒。默认时间按往年安排估算，也可按准考证设置自己的场次，均按北京时间计算。";

// Render the current count on the first response, not the count at build time.
export const dynamic = "force-dynamic";
export const metadata = pageMetadata(path, title, description);

export default function CountdownPage() {
  return (
    <main className="exam-countdown">
      <PageSchema path={path} title={title} description={description} />
      <CountDown initialNow={Date.now()} title={title} />
    </main>
  );
}
