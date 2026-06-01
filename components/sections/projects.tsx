"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  SectionShell,
  SectionHeading,
  itemVariants,
} from "@/components/section-shell";
import { projects } from "@/lib/data";

export function ProjectsSection() {
  return (
    <SectionShell>
      <motion.div variants={itemVariants}>
        <SectionHeading
          eyebrow="Timeline"
          title="vibe coding 项目"
          description="左右滑动浏览这些年做过的小项目"
        />
      </motion.div>

      {/* 横向滚动时间线 */}
      <motion.div variants={itemVariants} className="relative">
        {/* 贯穿的时间轴线 */}
        <div className="pointer-events-none absolute left-0 right-0 top-[2.15rem] h-px bg-white/[0.07]" />

        <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pb-4">
          {projects.map((p, i) => (
            <article
              key={p.name}
              className="group relative w-[280px] shrink-0 snap-start sm:w-[320px]"
            >
              {/* 年份节点 */}
              <div className="mb-5 flex items-center gap-3">
                <span className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full bg-background ring-2 ring-accent">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                <span className="text-sm font-semibold text-neutral-200">
                  {p.year}
                </span>
              </div>

              <Card className="h-[230px] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-accent/30">
                <CardContent className="flex h-full flex-col p-6">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-neutral-100">
                      {p.name}
                    </h3>
                    <a
                      href={p.link}
                      className="text-neutral-600 transition-colors hover:text-accent"
                      aria-label={`打开 ${p.name}`}
                    >
                      <ArrowUpRight className="h-5 w-5" />
                    </a>
                  </div>
                  <p className="mt-0.5 text-sm text-accent">{p.tagline}</p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-400">
                    {p.desc}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <Badge key={s} variant="outline">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </article>
          ))}
        </div>
      </motion.div>
    </SectionShell>
  );
}
