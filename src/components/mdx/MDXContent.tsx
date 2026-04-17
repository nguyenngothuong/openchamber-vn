import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { mdxComponents } from "@/mdx-components";

export async function MDXContent({ source }: { source: string }) {
  const { content } = await compileMDX({
    source,
    options: {
      parseFrontmatter: true,
      mdxOptions: {
        remarkPlugins: [
          [remarkGfm, { singleTilde: false }],
          remarkFrontmatter,
          remarkMdxFrontmatter,
        ],
        rehypePlugins: [rehypeSlug],
      },
    },
    components: mdxComponents,
  });

  return content;
}

export async function getMDXContent(filePath: string) {
  try {
    const fs = await import("fs");
    const source = fs.readFileSync(filePath, "utf8");

    const { content } = await compileMDX({
      source,
      options: {
        parseFrontmatter: true,
        mdxOptions: {
          remarkPlugins: [
            [remarkGfm, { singleTilde: false }],
            remarkFrontmatter,
            remarkMdxFrontmatter,
          ],
          rehypePlugins: [rehypeSlug],
        },
      },
      components: mdxComponents,
    });

    return content;
  } catch (error) {
    console.error("Error compiling MDX:", error);
    return null;
  }
}
