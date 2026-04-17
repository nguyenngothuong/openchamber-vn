import { Metadata } from "next";
import { siteConfig, docsMetadata } from "@/lib/seo-config";
import { ArticleJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { getMDXContent } from "@/components/mdx/MDXContent";

const slug = "custom-commands";
const meta = docsMetadata[slug];

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  keywords: meta.keywords,
  alternates: {
    canonical: `${siteConfig.url}/docs/${slug}`,
  },
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteConfig.url}/docs/${slug}`,
    type: "article",
  },
};

export default async function Page() {
  const mdxPath = `${process.cwd()}/src/app/docs/${slug}/content.mdx`;
  const content = await getMDXContent(mdxPath);

  if (!content) {
    return null;
  }

  return (
    <>
      <ArticleJsonLd
        title={meta.title}
        description={meta.description}
        slug={slug}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Trang chủ", url: siteConfig.url },
          { name: "Tài liệu", url: `${siteConfig.url}/docs` },
          { name: "Custom Commands", url: `${siteConfig.url}/docs/${slug}` },
        ]}
      />
      {content}
    </>
  );
}
