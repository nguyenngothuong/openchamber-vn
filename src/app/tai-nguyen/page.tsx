"use client";

import Link from "next/link";
import { useState } from "react";
import { repos, categories, type RepoItem, type ResourceCategory } from "@/lib/resources-config";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  ChevronLeft,
  ExternalLink,
  Github,
  Star,
  Sparkles,
  Server,
  Terminal,
  BookOpen,
  Settings,
  Rocket,
  Plus,
} from "lucide-react";

const categoryIcons: Record<ResourceCategory | 'all', React.ElementType> = {
  all: Sparkles,
  plugins: Sparkles,
  mcp: Server,
  commands: Terminal,
  skills: BookOpen,
  configs: Settings,
  starters: Rocket,
};

function RepoCard({ repo }: { repo: RepoItem }) {
  const Icon = categoryIcons[repo.category];
  
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block p-5 rounded-xl border border-zinc-800 hover:border-zinc-600 bg-zinc-900/50 hover:bg-zinc-800/50 transition-all"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-md bg-zinc-800 group-hover:bg-zinc-700 transition-colors">
            <Icon className="w-4 h-4 text-zinc-400 group-hover:text-[#F1ECEC] transition-colors" />
          </div>
          <h3 className="font-semibold text-white group-hover:text-[#F1ECEC] transition-colors line-clamp-1">
            {repo.name}
          </h3>
        </div>
        {repo.featured && (
          <Badge variant="outline" className="shrink-0 border-yellow-500/50 text-yellow-400 text-xs">
            <Star className="w-3 h-3 mr-1 fill-current" />
            Featured
          </Badge>
        )}
      </div>

      <p className="text-sm text-zinc-400 mb-4 line-clamp-2 min-h-[40px]">
        {repo.description}
      </p>

      <div className="flex items-center justify-between pt-3 border-t border-zinc-800">
        <span className="text-xs text-zinc-500">by {repo.author}</span>
        <span className="flex items-center gap-1.5 text-[#F1ECEC] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
          <Github className="w-4 h-4" />
          View
          <ExternalLink className="w-3 h-3" />
        </span>
      </div>
    </a>
  );
}

function CategoryContent({ category }: { category: string }) {
  const filteredRepos = category === 'all' 
    ? repos 
    : repos.filter(r => r.category === category);
  
  const featuredRepos = filteredRepos.filter(r => r.featured);
  const regularRepos = filteredRepos.filter(r => !r.featured);

  if (filteredRepos.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-4xl mb-4">📦</div>
        <h3 className="text-lg font-semibold text-white mb-2">
          Chưa có tài nguyên nào
        </h3>
        <p className="text-zinc-400">
          Danh mục này sẽ sớm được cập nhật. Hãy đóng góp repo của bạn!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8 mt-6">
      {/* Featured Section */}
      {featuredRepos.length > 0 && (
        <div>
          <h3 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-4 flex items-center gap-2">
            <Star className="w-3 h-3 text-yellow-500" />
            Được đề xuất ({featuredRepos.length})
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {featuredRepos.map(repo => (
              <RepoCard key={repo.name} repo={repo} />
            ))}
          </div>
        </div>
      )}

      {/* Regular Section */}
      {regularRepos.length > 0 && (
        <div>
          <h3 className="text-xs uppercase tracking-wider text-zinc-500 font-semibold mb-4">
            {featuredRepos.length > 0 ? 'Khác' : 'Tất cả'} ({regularRepos.length})
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {regularRepos.map(repo => (
              <RepoCard key={repo.name} repo={repo} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default function TaiNguyenPage() {
  const [activeCategory, setActiveCategory] = useState('all');

  return (
    <div className="min-h-screen bg-[#0a0a0a]">
      {/* Header */}
      <div className="border-b border-zinc-800 bg-zinc-900/50">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-6 text-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            Quay lại trang chủ
          </Link>

          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Kho Tài Nguyên OpenCode
              </h1>
              <p className="text-lg text-zinc-400 max-w-2xl">
                MCP servers, commands, skills, configs và templates từ cộng đồng.
                Tất cả đều miễn phí và open source.
              </p>
            </div>
            
            <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800/50 border border-zinc-700">
              <Github className="w-5 h-5 text-zinc-400" />
              <span className="text-sm text-zinc-300 font-medium">{repos.length} repos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        <Tabs 
          defaultValue="all" 
          value={activeCategory}
          onValueChange={setActiveCategory}
          className="w-full"
        >
          <TabsList className="flex-wrap h-auto gap-2 bg-transparent p-0 mb-2">
            {categories.map(cat => {
              const Icon = categoryIcons[cat.value as ResourceCategory | 'all'];
              const count = cat.value === 'all' 
                ? repos.length 
                : repos.filter(r => r.category === cat.value).length;
              
              return (
                <TabsTrigger 
                  key={cat.value} 
                  value={cat.value}
                  className="data-[state=active]:bg-zinc-700/30 data-[state=active]:text-[#F1ECEC] data-[state=active]:border-zinc-500/50 border border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:text-white hover:border-zinc-600 px-4 py-2 rounded-lg transition-all"
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {cat.label}
                  <Badge variant="secondary" className="ml-2 bg-zinc-800 text-zinc-500 text-xs">
                    {count}
                  </Badge>
                </TabsTrigger>
              );
            })}
          </TabsList>

          {categories.map(cat => (
            <TabsContent key={cat.value} value={cat.value}>
              <CategoryContent category={cat.value} />
            </TabsContent>
          ))}
        </Tabs>

        {/* Contribute CTA */}
        <div className="mt-16 p-6 md:p-8 rounded-xl border border-zinc-800 bg-gradient-to-r from-zinc-800/50 via-zinc-800/30 to-transparent">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2 flex items-center gap-2">
                <Plus className="w-5 h-5 text-[#F1ECEC]" />
                Bạn có repo hay?
              </h3>
              <p className="text-zinc-400">
                Đóng góp vào kho tài nguyên qua GitHub PR. Giúp cộng đồng OpenCode Việt Nam phát triển!
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/nichochar/opencode"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F1ECEC] hover:bg-white text-zinc-900 rounded-lg font-semibold transition-colors text-sm"
              >
                <Github className="w-4 h-4" />
                Thêm repo của bạn
              </a>
              <a
                href="https://www.facebook.com/groups/opencode.io.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-medium transition-colors text-sm border border-zinc-700"
              >
                Thảo luận trong Group
              </a>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/30">
            <Server className="w-5 h-5 text-[#F1ECEC] mb-2" />
            <h4 className="font-medium text-white mb-1">MCP Servers</h4>
            <p className="text-sm text-zinc-500">
              Model Context Protocol servers mở rộng khả năng của AI assistants
            </p>
          </div>
          <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/30">
            <BookOpen className="w-5 h-5 text-green-400 mb-2" />
            <h4 className="font-medium text-white mb-1">Skills</h4>
            <p className="text-sm text-zinc-500">
              Các skill templates để AI thực hiện tasks chuyên biệt
            </p>
          </div>
          <div className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/30">
            <Settings className="w-5 h-5 text-purple-400 mb-2" />
            <h4 className="font-medium text-white mb-1">Configs</h4>
            <p className="text-sm text-zinc-500">
              CLAUDE.md và configuration templates cho các project types
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
