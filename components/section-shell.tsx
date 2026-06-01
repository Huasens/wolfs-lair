"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/** 容器：子元素依次淡入（stagger） */
export const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.04 },
  },
};

/** 单个子项：轻微上移 + 淡入 */
export const itemVariants = {
  hidden: { opacity: 0, y: 14 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/** 包装一组内容，提供 stagger 入场动画 */
export function SectionShell({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={cn("space-y-5", className)}
    >
      {children}
    </motion.div>
  );
}

/** 每个区块标题，统一样式 */
export function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <motion.div variants={itemVariants} className="space-y-1">
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          {eyebrow}
        </p>
      )}
      <h2 className="text-2xl font-semibold text-neutral-100 sm:text-3xl">
        {title}
      </h2>
      {description && (
        <p className="text-sm text-neutral-400">{description}</p>
      )}
    </motion.div>
  );
}
