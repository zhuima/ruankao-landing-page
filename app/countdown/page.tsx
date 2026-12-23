import CountDown from "@/components/countdown";
import { official } from "@/lib/site";
import { pageMetadata, PageSchema } from "@/lib/seo";

const path = "/countdown";
const title = "2027 年上半年软考倒计时";
const description = "按准考证上的日期和开考时间设置个人倒计时，使用北京时间计算剩余天数、小时、分钟和秒。";

export const metadata = pageMetadata(path, title, description);

export default function CountdownPage() {
  return (
    <main className="flex min-h-[65vh] flex-col items-center bg-[#1e1f29] px-4 py-14 text-center text-white">
      <PageSchema path={path} title={title} description={description} />
      <h1 className="text-3xl font-bold md:text-5xl">{title}</h1>
      <p className="mt-5 max-w-xl leading-7 text-slate-200">
        每位考生的场次可能不同。请核对
        <a className="text-rose-200 underline" href={official.ticket}>准考证</a>
        上的日期和开考时间，再设置个人倒计时。考试安排以
        <a className="text-rose-200 underline" href={official.site}>官方通知</a>
        为准。
      </p>
      <CountDown />
    </main>
  );
}
