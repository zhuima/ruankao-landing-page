import Link from "next/link";
import HeroSection from "@/components/hero-section";
import Content from "@/components/content";
import Feature from "@/components/feature";
import Contact from "@/components/contact";
import Scrolling from "@/components/scrolling";
import GamsGoPromotion from "@/components/gamsgo-promotion";
import { homeDescription, homeTitle, questions, site } from "@/lib/site";
import { pageMetadata, pageSchema, Schema, siteSchema } from "@/lib/seo";

export const metadata = pageMetadata("/", homeTitle, homeDescription);

export default function Home() {
  const page = pageSchema("/", homeTitle, homeDescription);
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
      <Schema graph={[siteSchema(), page, faq]} />
      <div className="xl:container mx-auto px-6 md:px-12 lg:px-6">
        <GamsGoPromotion />
      </div>
      <HeroSection />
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
