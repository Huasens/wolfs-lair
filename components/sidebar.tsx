"use client";

import { motion } from "framer-motion";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { TABS, profile, type TabKey } from "@/lib/data";

interface SidebarProps {
  active: TabKey;
  onSelect: (key: TabKey) => void;
  /** 移动端：是否展开 */
  open: boolean;
  onClose: () => void;
}

/** 导航列表：选项之间用细分割线隔开，当前项有橙色竖条 */
function NavList({
  active,
  onSelect,
}: {
  active: TabKey;
  onSelect: (key: TabKey) => void;
}) {
  return (
    <nav className="flex-1 overflow-y-auto px-3 py-2">
      <ul>
        {TABS.map((tab, i) => {
          const isActive = active === tab.key;
          return (
            <li key={tab.key}>
              <button
                onClick={() => onSelect(tab.key)}
                className={cn(
                  "group relative flex w-full items-center rounded-2xl px-4 py-3 text-left text-sm transition-colors duration-200",
                  isActive
                    ? "bg-white/[0.04] text-neutral-50"
                    : "text-neutral-400 hover:bg-white/[0.03] hover:text-neutral-200"
                )}
              >
                {/* 选中态：左侧橙色竖条 */}
                {isActive && (
                  <motion.span
                    layoutId="active-bar"
                    className="absolute left-1 top-1/2 h-5 w-1 -translate-y-1/2 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={cn(
                    "font-medium transition-colors",
                    isActive && "text-neutral-50"
                  )}
                >
                  {tab.label}
                </span>
              </button>
              {/* 选项之间的细分割线（最后一项不画） */}
              {i !== TABS.length - 1 && (
                <div className="mx-4 h-px bg-white/[0.05]" />
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function Sidebar({ active, onSelect, open, onClose }: SidebarProps) {
  return (
    <>
      {/* 移动端遮罩 */}
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm md:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}

      <aside
        className={cn(
          "fixed left-0 top-0 z-40 flex h-full w-[280px] flex-col border-r border-white/[0.06] bg-card/60 backdrop-blur-xl",
          "transition-transform duration-300 ease-out md:w-[260px] md:translate-x-0",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* 头部：身份信息 */}
        <div className="flex items-center justify-between p-6">
          <div className="flex items-center gap-3">
            <Avatar fallback={profile.avatarText} className="h-12 w-12 text-sm" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-neutral-100">
                {profile.name}
              </p>
              <p className="truncate text-xs text-neutral-500">{profile.role}</p>
            </div>
          </div>
          {/* 移动端关闭按钮 */}
          <button
            onClick={onClose}
            className="rounded-xl p-2 text-neutral-400 hover:bg-white/[0.06] hover:text-neutral-100 md:hidden"
            aria-label="关闭菜单"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* 导航 */}
        <NavList active={active} onSelect={onSelect} />

        {/* 底部 */}
        <div className="border-t border-white/[0.06] p-6">
          <p className="text-xs text-neutral-600">{profile.handle}</p>
          <p className="mt-1 text-xs text-neutral-700">{profile.location}</p>
        </div>
      </aside>
    </>
  );
}
