import type { MDXComponents } from "mdx/types";
import React from "react";
import { AffiliateBox, MiniMaxLink, GLMLink } from "@/components/affiliate/AffiliateBox";
import { HostingBox, OpenCodeHostingBox, VPSLink, VPSn8nLink } from "@/components/affiliate/HostingBox";

function generateSlug(text: string): string {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u00ff]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const mdxComponents: MDXComponents = {
  h1: ({ children }) => {
    const text = typeof children === "string" ? children : "";
    const id = generateSlug(text);
    return (
      <h1 id={id} className="text-3xl md:text-4xl font-bold mb-6 text-white scroll-mt-28">
        {children}
      </h1>
    );
  },
  h2: ({ children }) => {
    const text = typeof children === "string" ? children : "";
    const id = generateSlug(text);
    return (
      <h2 id={id} className="text-2xl md:text-3xl font-bold mt-10 mb-4 text-white border-b border-zinc-800 pb-2 scroll-mt-28">
        {children}
      </h2>
    );
  },
  h3: ({ children }) => {
    const text = typeof children === "string" ? children : "";
    const id = generateSlug(text);
    return (
      <h3 id={id} className="text-xl md:text-2xl font-semibold mt-8 mb-3 text-white scroll-mt-28">
        {children}
      </h3>
    );
  },
  h4: ({ children }) => {
    const text = typeof children === "string" ? children : "";
    const id = generateSlug(text);
    return (
      <h4 id={id} className="text-lg font-semibold mt-6 mb-2 text-zinc-200 scroll-mt-28">
        {children}
      </h4>
    );
  },
  p: ({ children }) => (
    <p className="text-zinc-300 leading-relaxed mb-4">{children}</p>
  ),
  ul: ({ children }) => (
    <ul className="list-disc list-inside mb-4 space-y-1 text-zinc-300 ml-4">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="list-decimal list-inside mb-4 space-y-1 text-zinc-300 ml-4">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="text-zinc-300 pl-1">{children}</li>,
  a: ({ href, children }) => (
    <a
      href={href}
      className="text-[#F1ECEC] hover:text-white underline underline-offset-2"
      target={href?.startsWith("http") ? "_blank" : undefined}
      rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="border-l-4 border-zinc-500 pl-4 py-2 my-4 bg-zinc-800/50 rounded-r-lg italic text-zinc-300">
      {children}
    </blockquote>
  ),
  code: ({ children, className }) => {
    const isInline = !className;
    if (isInline) {
      return (
        <code className="bg-zinc-800 text-[#F1ECEC] px-1.5 py-0.5 rounded text-sm font-mono">
          {children}
        </code>
      );
    }
    return (
      <code className={`${className} font-mono text-sm block text-zinc-300`}>
        {children}
      </code>
    );
  },
  pre: ({ children }) => (
    <pre className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 overflow-x-auto mb-4 text-sm">
      {children}
    </pre>
  ),
  table: ({ children }) => (
    <div className="overflow-x-auto mb-6 my-4">
      <table className="min-w-full border-collapse border border-zinc-700 rounded-lg overflow-hidden">
        {children}
      </table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-zinc-800 border-b border-zinc-700">
      {children}
    </thead>
  ),
  tbody: ({ children }) => (
    <tbody className="bg-zinc-900/50 divide-y divide-zinc-800">
      {children}
    </tbody>
  ),
  tr: ({ children }) => (
    <tr className="hover:bg-zinc-800/50 transition-colors">
      {children}
    </tr>
  ),
  th: ({ children }) => (
    <th className="text-left px-4 py-3 font-semibold text-zinc-100 border-r border-zinc-700 last:border-r-0">
      {children}
    </th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-3 text-zinc-300 border-r border-zinc-800 last:border-r-0">
      {children}
    </td>
  ),
  hr: () => <hr className="border-zinc-800 my-8" />,
  strong: ({ children }) => (
    <strong className="font-semibold text-white">{children}</strong>
  ),
  em: ({ children }) => <em className="italic text-zinc-300">{children}</em>,
  // Callout component for tips, warnings, info
  Callout: ({ type = "info", children }: { type?: "tip" | "info" | "warning" | "danger"; children: React.ReactNode }) => {
    const styles = {
      tip: "border-green-500/50 bg-green-500/10 text-green-200",
      info: "border-blue-500/50 bg-blue-500/10 text-blue-200",
      warning: "border-yellow-500/50 bg-yellow-500/10 text-yellow-200",
      danger: "border-red-500/50 bg-red-500/10 text-red-200",
    };
    const icons = {
      tip: "💡",
      info: "ℹ️",
      warning: "⚠️",
      danger: "🚨",
    };
    return (
      <div className={`border-l-4 pl-4 py-3 my-4 rounded-r-lg ${styles[type]}`}>
        <span className="mr-2">{icons[type]}</span>
        {children}
      </div>
    );
  },
  // Affiliate components
  AffiliateBox,
  MiniMaxLink,
  GLMLink,
  // Hosting components
  HostingBox,
  OpenCodeHostingBox,
  VPSLink,
  VPSn8nLink,
};

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...mdxComponents,
    ...components,
  };
}

export { mdxComponents };
