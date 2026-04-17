"use client";

import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";

interface Heading {
  id: string;
  text: string;
  level: number;
}

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\u00c0-\u00ff]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function extractHeadings(): Heading[] {
  const elements = document.querySelectorAll(".prose h2, .prose h3, .prose h4");
  
  return Array.from(elements).map((element, index) => {
    const text = element.textContent || "";
    const existingId = element.id;
    const slug = generateSlug(text);

    if (!existingId && slug) {
      element.id = slug;
    }

    return {
      id: existingId || slug || `heading-${index}`,
      text: text.replace(/^[🚀⚖️💥💸🔓🤖📊🎓🔐💭📚🎯🔥✨📈🤔💡📌✅❌🔧]+/, "").trim(),
      level: parseInt(element.tagName.charAt(1)),
    };
  });
}

export function TableOfContents() {
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>("");
  const [isVisible, setIsVisible] = useState(false);
  const retryCountRef = useRef(0);

  useEffect(() => {
    const scanHeadings = () => {
      const extracted = extractHeadings();
      
      if (extracted.length === 0) {
        retryCountRef.current += 1;
        if (retryCountRef.current < 20) {
          setTimeout(scanHeadings, 50);
        }
        return;
      }
      
      setHeadings(extracted);
      setIsVisible(true);
      retryCountRef.current = 0;
    };

    scanHeadings();

    const observer = new MutationObserver(() => {
      const extracted = extractHeadings();
      if (extracted.length > 0) {
        setHeadings(extracted);
        setIsVisible(true);
      }
    });

    const contentElement = document.querySelector(".prose");
    if (contentElement) {
      observer.observe(contentElement, {
        childList: true,
        subtree: true,
      });
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible || headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-100px 0px -66% 0px" }
    );

    document.querySelectorAll(".prose h2, .prose h3, .prose h4").forEach(
      (element) => {
        observer.observe(element);
      }
    );

    return () => observer.disconnect();
  }, [isVisible, headings.length]);

  if (!isVisible || headings.length === 0) return null;

  return (
    <nav className="hidden xl:block sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto">
      <h4 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">
        Mục lục
      </h4>
      <ul className="space-y-2 border-l border-zinc-800">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className={cn(
                "block pl-4 py-1.5 text-sm transition-colors border-l-2 -ml-[2px]",
                heading.level === 2 && "ml-0",
                heading.level === 3 && "ml-4 text-zinc-500",
                heading.level === 4 && "ml-8 text-zinc-500 text-xs",
                activeId === heading.id
                  ? "border-[#F1ECEC] text-white"
                  : "border-transparent text-zinc-500 hover:text-zinc-300"
              )}
              onClick={(e) => {
                e.preventDefault();
                const element = document.getElementById(heading.id);
                if (element) {
                  const offset = 100;
                  const elementPosition = element.getBoundingClientRect().top;
                  const offsetPosition = elementPosition + window.scrollY - offset;

                  window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth",
                  });
                }
              }}
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
