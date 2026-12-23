import { notFound } from "next/navigation";
import { allDocs } from "contentlayer/generated";
import DocFooter from "@/components/doc-footer";
import { getTableOfContents } from "@/lib/toc";
import { Mdx } from "@/components/mdx-components";
import { DocsPageHeader } from "@/components/page-header";
import { DocsPager } from "@/components/pager";
import { DashboardTableOfContents } from "@/components/toc";
import Comments from "@/components/comment";

import "../../../mdx.css";
import { Metadata } from "next";

import { pageMetadata, PageSchema } from "@/lib/seo";
import { official } from "@/lib/site";

interface DocPageProps {
  params: {
    slug: string[];
  };
}

async function getDocFromParams(params: any) {
  const slug = params.slug?.join("/") || "";
  const doc = allDocs.find((doc) => doc.published && doc.slugAsParams === slug);

  return doc;
}

export async function generateMetadata({
  params,
}: DocPageProps): Promise<Metadata> {
  const doc = await getDocFromParams(params);

  if (!doc) {
    return {};
  }

  const isIndex = doc.slug === "/docs";
  return pageMetadata(
    doc.slug,
    isIndex ? "软考知识库与资格分类" : doc.title + " · 软考知识库",
    isIndex ? "按初级、中级、高级查找软考资格介绍、证书信息和备考资料，了解各科目的学习内容与考试背景。" : doc.title + "的历年考试介绍与复习建议。" + (doc.description || ""),
    !isIndex
  );
}

export async function generateStaticParams(): Promise<
  DocPageProps["params"][]
> {
  return allDocs.filter((item) => item.published).map((doc) => ({
    slug: doc.slugAsParams.split("/"),
  }));
}

export default async function DocPage({ params }: DocPageProps) {
  const repo = process.env.COMMENTS_REPO;
  const repoId = process.env.COMMENTS_REPO_ID;
  const category = process.env.COMMENTS_CATEGORY;
  const categoryId = process.env.COMMENTS_CATEGORY_ID;

  const doc = await getDocFromParams(params);

  if (!doc) {
    notFound();
  }

  const toc = await getTableOfContents(doc.body.raw);

  return (
    <main className="relative min-w-0 break-words py-6 lg:gap-10 lg:py-10 xl:grid xl:grid-cols-[1fr_300px]">
      <PageSchema
        path={doc.slug}
        title={doc.slug === "/docs" ? "软考知识库与资格分类" : doc.title}
        description={doc.description || doc.title}
        parent={doc.slug === "/docs" ? undefined : { slug: "/docs", title: "知识库" }}
        date={doc.time}
      />
      <div className="mx-auto w-full min-w-0">
        <DocsPageHeader
          heading={doc.slug === "/docs" ? "软考知识库与资格分类" : doc.title}
          text={doc.description}
          time={doc.time}
        />
        <p className="mb-5 text-sm leading-6 text-slate-600">
          本文保留发布时的资料。报考要求、时间和费用请核对
          <a className="text-indigo-700 underline" href={official.site}>中国计算机技术职业资格网</a>
          和本考区当期公告。
        </p>
        <Mdx code={doc.body.code} />
        <hr className="my-4 md:my-6" />
        <DocFooter pageTitle={doc.title} />
        <DocsPager doc={doc} />
        <Comments
          repo={repo}
          repoId={repoId}
          category={category}
          categoryId={categoryId}
        />
      </div>
      <div className="hidden text-sm xl:block">
        <div className="sticky top-16 -mt-10 max-h-[calc(var(--vh)-4rem)] overflow-y-auto pt-10">
          <DashboardTableOfContents toc={toc} />
        </div>
      </div>
    </main>
  );
}
