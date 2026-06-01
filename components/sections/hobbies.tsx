"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import {
  SectionShell,
  SectionHeading,
  itemVariants,
} from "@/components/section-shell";
import { hobbies } from "@/lib/data";

export function HobbiesSection() {
  return (
    <SectionShell>
      <motion.div variants={itemVariants}>
        <SectionHeading
          eyebrow="Life"
          title="兴趣爱好"
          description="工作之外，让生活保持鲜活的事情"
        />
      </motion.div>

      <motion.div
        variants={itemVariants}
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {hobbies.map((h) => (
          <Card
            key={h.title}
            className="group transition-all duration-300 hover:-translate-y-1 hover:border-accent/30"
          >
            <CardContent className="p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.05] text-2xl transition-transform duration-300 group-hover:scale-110">
                {h.emoji}
              </div>
              <h3 className="mt-4 text-base font-semibold text-neutral-100">
                {h.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-neutral-400">
                {h.desc}
              </p>
            </CardContent>
          </Card>
        ))}
      </motion.div>
    </SectionShell>
  );
}
