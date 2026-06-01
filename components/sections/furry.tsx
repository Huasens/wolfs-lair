"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  SectionShell,
  SectionHeading,
  itemVariants,
} from "@/components/section-shell";
import { furry } from "@/lib/data";

export function FurrySection() {
  return (
    <SectionShell>
      <motion.div variants={itemVariants}>
        <SectionHeading
          eyebrow="Community"
          title="furry 相关"
          description="关于我的兽设与社群生活"
        />
      </motion.div>

      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="p-7">
            <p className="text-sm leading-relaxed text-neutral-300">
              {furry.intro}
            </p>
          </CardContent>
        </Card>
      </motion.div>

      {/* 兽设卡片 */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="flex flex-col gap-6 p-7 sm:flex-row sm:items-center">
            <div className="flex h-28 w-28 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-accent/40 via-accent/10 to-transparent ring-1 ring-white/10">
              <span className="text-3xl">🦊</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-neutral-100">
                {furry.fursona.name}
              </h3>
              <p className="text-sm text-accent">{furry.fursona.species}</p>
              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {furry.fursona.desc}
              </p>
              {/* 配色 */}
              <div className="mt-4 flex items-center gap-2">
                <span className="text-xs text-neutral-500">配色</span>
                {furry.fursona.colors.map((c) => (
                  <span
                    key={c}
                    className="h-6 w-6 rounded-full ring-1 ring-white/15"
                    style={{ backgroundColor: c }}
                    title={c}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* 标签 */}
      <motion.div variants={itemVariants}>
        <Card>
          <CardContent className="flex flex-wrap gap-2 p-7">
            {furry.tags.map((t) => (
              <Badge key={t} variant="accent">
                {t}
              </Badge>
            ))}
          </CardContent>
        </Card>
      </motion.div>
    </SectionShell>
  );
}
