"use client";

import { motion } from "framer-motion";
import { Mail, Github, Twitter, MapPin, ArrowUpRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  SectionShell,
  SectionHeading,
  itemVariants,
} from "@/components/section-shell";
import { intro, skills, experiences, stats, contacts } from "@/lib/data";

const iconMap = {
  mail: Mail,
  github: Github,
  twitter: Twitter,
  map: MapPin,
} as const;

export function HomeSection() {
  return (
    <SectionShell>
      <HeroBlock />
      <StatsBlock />
      <div className="grid gap-5 lg:grid-cols-5">
        <SkillsBlock />
        <ContactBlock />
      </div>
      <ExperienceBlock />
    </SectionShell>
  );
}

/* ---------- Hero：问候 + 介绍 ---------- */
function HeroBlock() {
  return (
    <motion.div variants={itemVariants}>
      <Card>
        <CardContent className="p-7 sm:p-9">
          <p className="text-sm font-medium text-accent">{intro.greeting}</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-50 sm:text-4xl">
            {intro.name}
          </h1>
          <p className="mt-3 max-w-xl text-base text-neutral-300">
            {intro.tagline}
          </p>
          <div className="mt-5 space-y-3">
            {intro.paragraphs.map((p, i) => (
              <p key={i} className="max-w-2xl text-sm leading-relaxed text-neutral-400">
                {p}
              </p>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ---------- 数据指标 ---------- */
function StatsBlock() {
  return (
    <motion.div variants={itemVariants} className="grid grid-cols-3 gap-5">
      {stats.map((s) => (
        <Card key={s.label}>
          <CardContent className="flex flex-col items-center justify-center py-6 text-center sm:py-7">
            <span className="text-2xl font-bold text-accent sm:text-3xl">
              {s.value}
            </span>
            <span className="mt-1 text-xs text-neutral-400 sm:text-sm">
              {s.label}
            </span>
          </CardContent>
        </Card>
      ))}
    </motion.div>
  );
}

/* ---------- 技能 / 技术栈 ---------- */
function SkillsBlock() {
  return (
    <motion.div variants={itemVariants} className="lg:col-span-3">
      <Card className="h-full">
        <CardContent className="p-7">
          <SectionHeading eyebrow="Skills" title="技能 / 技术栈" />
          <div className="mt-5 space-y-5">
            {skills.map((s) => (
              <div key={s.group}>
                <p className="mb-2.5 text-sm font-medium text-neutral-300">
                  {s.group}
                </p>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <Badge key={item}>{item}</Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ---------- 联系方式 ---------- */
function ContactBlock() {
  return (
    <motion.div variants={itemVariants} className="lg:col-span-2">
      <Card className="h-full">
        <CardContent className="p-7">
          <SectionHeading eyebrow="Contact" title="联系方式" />
          <ul className="mt-5 space-y-2">
            {contacts.map((c) => {
              const Icon = iconMap[c.icon as keyof typeof iconMap];
              const inner = (
                <span className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors duration-200 group-hover:bg-white/[0.04]">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/[0.05] text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-neutral-500">{c.label}</span>
                    <span className="block truncate text-sm text-neutral-200">{c.value}</span>
                  </span>
                  {c.href && (
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-neutral-600 transition-colors group-hover:text-accent" />
                  )}
                </span>
              );
              return (
                <li key={c.label}>
                  {c.href ? (
                    <a href={c.href} target="_blank" rel="noreferrer" className="group block">
                      {inner}
                    </a>
                  ) : (
                    <div className="group block">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </CardContent>
      </Card>
    </motion.div>
  );
}

/* ---------- 核心经历（纵向时间线） ---------- */
function ExperienceBlock() {
  return (
    <motion.div variants={itemVariants}>
      <Card>
        <CardContent className="p-7">
          <SectionHeading eyebrow="Experience" title="核心经历" />
          <ol className="mt-6 space-y-6">
            {experiences.map((exp, i) => (
              <li key={i} className="relative pl-8">
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full border-2 border-accent bg-background" />
                {i !== experiences.length - 1 && (
                  <span className="absolute left-[5px] top-5 h-[calc(100%+0.5rem)] w-px bg-white/[0.08]" />
                )}
                <p className="text-xs font-medium text-accent">{exp.period}</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-x-2">
                  <h4 className="text-sm font-semibold text-neutral-100">
                    {exp.title}
                  </h4>
                  <span className="text-xs text-neutral-500">· {exp.org}</span>
                </div>
                <p className="mt-1 text-sm leading-relaxed text-neutral-400">
                  {exp.desc}
                </p>
              </li>
            ))}
          </ol>
        </CardContent>
      </Card>
    </motion.div>
  );
}


