import Link from "next/link";
import { notFound } from "next/navigation";
import { allGuides } from "contentlayer/generated";
import Comments from "@/components/comment";
import DocFooter from "@/components/doc-footer";
import { getTableOfContents } from "@/lib/toc";
import { Icons } from "@/components/icons";
import { Mdx } from "@/components/mdx-components";
import { DocsPageHeader } from "@/components/page-header";
import { DashboardTableOfContents } from "@/components/toc";

import "../../../mdx.css";
import { Metadata } from "next";

import { pageMetadata, PageSchema } from "@/lib/seo";
import { official } from "@/lib/site";

interface GuidePageProps {
  params: {
    slug: string[];
  };
}

async function getGuideFromParams(params: any) {
  const slug = params?.slug?.join("/");
  const guide = allGuides.find((guide) => guide.published && guide.slugAsParams === slug);

  return guide;
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const guide = await getGuideFromParams(params);

  if (!guide) {
    return {};
  }

  return pageMetadata(guide.slug, guide.title + " · 备考指南",
    guide.title + "。" + (guide.description || "软考备考经验与方法。"), true);
}

export async function generateStaticParams(): Promise<
  GuidePageProps["params"][]
> {
  return allGuides.filter((item) => item.published).map((guide) => ({
    slug: guide.slugAsParams.split("/"),
  }));
}

export default async function GuidePage({ params }: GuidePageProps) {
  const repo = process.env.COMMENTS_REPO;
  const repoId = process.env.COMMENTS_REPO_ID;
  const category = process.env.COMMENTS_CATEGORY;
  const categoryId = process.env.COMMENTS_CATEGORY_ID;
  const guide = await getGuideFromParams(params);

  if (!guide) {
    notFound();
  }

  const toc = await getTableOfContents(guide.body.raw);

  return (
    <main className="relative min-w-0 break-words py-6 lg:grid lg:grid-cols-[1fr_300px] lg:gap-10 lg:py-10 xl:gap-20">
      <PageSchema
        path={guide.slug}
        title={guide.title}
        description={guide.description || guide.title}
        parent={{ slug: "/guides", title: "备考指南" }}
        date={guide.date}
      />
      <div className="min-w-0">
        <DocsPageHeader heading={guide.title} text={guide.description} time={guide.date.slice(0, 10)} />
        <p className="mb-5 text-sm leading-6 text-slate-600">
          本文保留发布时的资料。报考要求、时间和费用请核对
          <a className="text-indigo-700 underline" href={official.site}>中国计算机技术职业资格网</a>
          和本考区当期公告。
        </p>
        <Mdx code={guide.body.code} />
        <hr className="my-4" />
        <div className="flex justify-center py-6 lg:py-10">
          <Link
            href="/guides"
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none ring-offset-background hover:bg-accent hover:text-accent-foreground h-10 py-2 px-4"
          >
            <Icons.chevronLeft className="mr-2 h-4 w-4" />
            查看所有资源
          </Link>
        </div>
        <DocFooter pageTitle={guide.title} />
        <Comments
          repo={repo}
          repoId={repoId}
          category={category}
          categoryId={categoryId}
        />
      </div>

      <div className="hidden text-sm lg:block">
        <div className="sticky top-16 -mt-10 max-h-[calc(var(--vh)-4rem)] overflow-y-auto pt-10">
          <DashboardTableOfContents toc={toc} />
        </div>
      </div>
    </main>
  );
}
