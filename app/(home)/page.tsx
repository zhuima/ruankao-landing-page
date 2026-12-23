import Link from "next/link";
import HeroSection from "@/components/hero-section";
import Content from "@/components/content";
import Feature from "@/components/feature";
import Contact from "@/components/contact";
import Scrolling from "@/components/scrolling";
import GamsGoPromotion from "@/components/gamsgo-promotion";
import { homeDescription, homeTitle, questions, site, subjects } from "@/lib/site";
import { pageMetadata, pageSchema, Schema, siteSchema } from "@/lib/seo";

export const metadata = pageMetadata("/", homeTitle, homeDescription);

export default function Home() {
  const page = pageSchema("/", homeTitle, homeDescription);
  const list = {
    "@type": "ItemList", "@id": site + "/#subjects", name: "按科目查找软考备考资料",
    numberOfItems: subjects.length,
    itemListElement: subjects.map(({ name, href }, i) => ({
      "@type": "ListItem", position: i + 1, name, url: site + href,
    })),
  };
  const faq = {
    "@type": "FAQPage",
    "@id": site + "/#faq",
    isPartOf: { "@id": page["@id"] },
    mainEntity: questions.map(({ id, question, answer }) => ({
      "@type": "Question", "@id": site + "/#" + id, name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <main>
      <Schema graph={[siteSchema(), { ...page, mainEntity: { "@id": list["@id"] } }, list, faq]} />
      <div className="xl:container mx-auto px-6 md:px-12 lg:px-6">
        <GamsGoPromotion />
      </div>
      <HeroSection />
      <section id="subjects" className="xl:container mx-auto scroll-mt-24 px-6 pt-8 md:px-12 lg:px-6" aria-labelledby="subjects-title">
        <h2 id="subjects-title" className="text-2xl font-bold text-slate-900">按科目查找软考备考资料</h2>
        <p className="mt-3 max-w-5xl leading-7 text-slate-700">
          以下是历年科目介绍和练习示例。准备报考前，请按
          <a className="text-indigo-700 underline" href="#registration">报名指引</a>
          确认所在考区是否开考。还没选好方向，可以先做一道对应的练习。
        </p>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          {subjects.map(({ level, name, href, practice }) => (
            <article key={href} className="rounded-xl border border-slate-200 p-5">
              <h3 className="flex items-center gap-3 font-semibold text-slate-900">
                <span className="shrink-0 rounded-md bg-indigo-50 px-2 py-1 text-sm text-indigo-800">{level}</span>
                <Link href={href} className="text-indigo-800 hover:underline">{name} →</Link>
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-700">{practice}</p>
            </article>
          ))}
        </div>
        <nav className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-indigo-700" aria-label="专项练习">
          <Link className="hover:underline" href="/guides/30-Key-Strategies-for-Solving-Case-Study-in-Software-Qualification-Exam">案例分析的 30 个解题技巧 →</Link>
          <Link className="hover:underline" href="/guides/english-chinese-glossary-of-network-planning-designer-terms">网络规划设计师中英术语表 →</Link>
          <Link className="hover:underline" href="/guides/about-treatises">论文练习方法 →</Link>
        </nav>
      </section>
      <section id="faq" className="xl:container mx-auto scroll-mt-24 px-6 py-10 md:px-12 lg:px-6" aria-labelledby="faq-title">
        <h2 id="faq-title" className="mb-5 text-2xl font-bold text-slate-900">2027 年上半年软考常见问题</h2>
        {questions.map(({ id, question, answer, links }) => (
          <section key={id} id={id} className="scroll-mt-24 border-t border-slate-200 py-5">
            <h3 className="mb-2 text-lg font-semibold"><a href={"#" + id}>{question}</a></h3>
            <p className="max-w-5xl leading-7 text-slate-700">{answer}</p>
            <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-sm text-indigo-700">
              {links.map(([label, href]) => (
                <Link key={href} href={href} className="hover:underline">{label} →</Link>
              ))}
            </div>
          </section>
        ))}
      </section>
      <Content />
      <Feature />
      <Scrolling />
      <Contact />
    </main>
  );
}
