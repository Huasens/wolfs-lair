"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu } from "lucide-react";
import { Sidebar } from "@/components/sidebar";
import { HomeSection } from "@/components/sections/home";
import { FurrySection } from "@/components/sections/furry";
import { ProjectsSection } from "@/components/sections/projects";
import { HobbiesSection } from "@/components/sections/hobbies";
import { TABS, type TabKey } from "@/lib/data";

const sectionMap: Record<TabKey, React.ComponentType> = {
  home: HomeSection,
  furry: FurrySection,
  projects: ProjectsSection,
  hobbies: HobbiesSection,
};

export default function Page() {
  const [active, setActive] = useState<TabKey>("home");
  const [open, setOpen] = useState(false);

  const ActiveSection = sectionMap[active];
  const activeLabel = TABS.find((t) => t.key === active)?.label ?? "";

  const handleSelect = (key: TabKey) => {
    setActive(key);
    setOpen(false); // 移动端选择后自动收起
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        active={active}
        onSelect={handleSelect}
        open={open}
        onClose={() => setOpen(false)}
      />

      {/* 右侧内容区，桌面端留出侧边栏宽度 */}
      <main className="md:pl-[260px]">
        {/* 移动端顶栏 */}
        <header className="sticky top-0 z-20 flex items-center gap-3 border-b border-white/[0.06] bg-background/80 px-4 py-3 backdrop-blur-xl md:hidden">
          <button
            onClick={() => setOpen(true)}
            className="rounded-xl p-2 text-neutral-300 hover:bg-white/[0.06]"
            aria-label="打开菜单"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="text-sm font-medium text-neutral-200">
            {activeLabel}
          </span>
        </header>

        <div className="mx-auto w-full max-w-3xl px-5 py-8 sm:px-8 sm:py-12 lg:max-w-4xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <ActiveSection />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
