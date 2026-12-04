
"use client";

import { useRef } from "react";

import {
  GraduationCap,
  BookOpen,
  Code2,
  ArrowUpRight,
  Sparkles,
  CalendarDays,
  MapPin,
  Award,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ========================================
   EDUCATION TYPES
======================================== */

type EducationItem = {
  degree: string;
  institution: string;
  institutionUrl: string;
  period: string;
  status: string;
  location: string;
  description: string;
  icon: LucideIcon;
  current?: boolean;
  cgpa?: string;
  details: string[];
};

/* ========================================
   EDUCATION DATA
======================================== */

const education: EducationItem[] = [
  {
    degree: "Master of Computer Applications",
    institution: "Adamas University",
    institutionUrl: "https://adamasuniversity.ac.in/",
    period: "2025 — 2027",
    status: "PURSUING",
    location: "Barasat, Kolkata, West Bengal, India",
    description:
      "Currently pursuing my Master of Computer Applications (MCA) at Adamas University. I am continuing to develop my understanding of computer science and software development through academic coursework and hands-on project work.",
    icon: GraduationCap,
    current: true,
    details: [
      "Computer Science",
      "Software Development",
      "Academic Projects",
    ],
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "Adamas University",
    institutionUrl: "https://adamasuniversity.ac.in/",
    period: "2025",
    status: "GRADUATED",
    location: "Barasat, Kolkata, West Bengal, India",
    description:
      "Completed my Bachelor of Computer Applications (BCA) in 2025 from Adamas University, gaining foundational knowledge in computer applications and related technical subjects.",
    icon: BookOpen,
    cgpa: "7.40 / 10",
    details: [
      "Computer Applications",
      "Academic Learning",
      "Technical Fundamentals",
    ],
  },
];

/* ========================================
   EDUCATION COMPONENT
======================================== */

export default function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  /* ========================================
     GSAP SCROLL ANIMATION
  ======================================== */

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      gsap.from(".education-reveal", {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.utils
        .toArray<HTMLElement>(".education-card")
        .forEach((card) => {
          gsap.from(card, {
            y: 65,
            opacity: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          });
        });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="education"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#08090d] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* ========================================
          BACKGROUND GLOW
      ======================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-200px] top-20 h-[550px] w-[550px] rounded-full bg-[#38d9ff]/[0.035] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* ========================================
            SECTION LABEL
        ======================================== */}

        <div className="education-reveal mb-6 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#38d9ff]" />

          <span className="text-xs uppercase tracking-[0.25em] text-gray-400">
            04 / My Journey
          </span>
        </div>

        {/* ========================================
            MAIN HEADING
        ======================================== */}

        <div className="mb-16 flex flex-col justify-between gap-7 lg:mb-24 lg:flex-row lg:items-end">
          <h2 className="education-reveal text-[clamp(2.7rem,7vw,6rem)] font-bold leading-[1.05] tracking-[-0.065em] text-white">
            MY
            <br />
            <span className="text-[#38d9ff]">
              JOURNEY.
            </span>
          </h2>

          <p className="education-reveal max-w-md text-sm leading-7 text-gray-400 sm:text-base">
            Every step in my journey has shaped the way I
            think, learn, and build. Here is a glimpse into
            my academic background and development path.
          </p>
        </div>

        {/* ========================================
            EDUCATION HEADING
        ======================================== */}

        <div className="education-reveal mb-12 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38d9ff]/20 bg-[#38d9ff]/[0.06] text-[#38d9ff]">
            <GraduationCap size={23} />
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white sm:text-2xl">
              Education
            </h3>

            <p className="mt-1 text-xs text-gray-500">
              Academic background & learning
            </p>
          </div>
        </div>

        {/* ========================================
            EDUCATION TIMELINE
        ======================================== */}

        <div className="relative ml-3 border-l border-[#38d9ff]/20 pl-8 sm:ml-5 sm:pl-12">
          {education.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.degree}
                className="education-card relative mb-9 last:mb-0"
              >
                {/* Timeline Dot */}

                <div className="education-timeline-dot absolute -left-[43px] top-9 flex h-5 w-5 items-center justify-center rounded-full border border-[#38d9ff] bg-[#08090d] sm:-left-[59px]">
                  <span className="h-2 w-2 rounded-full bg-[#38d9ff]" />
                </div>

                {/* ========================================
                    ROTATING NEON CARD
                ======================================== */}

                <div className="education-neon-card group relative isolate rounded-[28px] p-[1.5px]">
                  {/* Rotating Border */}

                  <div
                    aria-hidden="true"
                    className="education-neon-border pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
                  >
                    <div className="education-neon-beam" />
                  </div>

                  {/* Inner Card */}

                  <div className="relative z-10 overflow-hidden rounded-[26px] bg-[#10141c] p-7 sm:p-9 lg:p-11">
                    {/* Background Grid */}

                    <div
                      aria-hidden="true"
                      className="education-grid-bg pointer-events-none absolute inset-0 opacity-30"
                    />

                    {/* Background Glow */}

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#38d9ff]/[0.035] blur-[80px] transition-all duration-500 group-hover:bg-[#38d9ff]/[0.08]"
                    />

                    <div className="relative z-10">
                      {/* ========================================
                          TOP INFORMATION
                      ======================================== */}

                      <div className="mb-7 flex flex-wrap items-start justify-between gap-5">
                        <div className="flex items-center gap-4">
                          {/* Degree Icon */}

                          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#38d9ff]/20 bg-[#38d9ff]/[0.07] text-[#38d9ff]">
                            <Icon
                              size={26}
                              strokeWidth={1.5}
                            />
                          </div>

                          {/* Period and Location */}

                          <div>
                            <div className="flex items-center gap-2 text-xs text-gray-500">
                              <CalendarDays
                                size={14}
                                className="shrink-0"
                              />

                              <span>{item.period}</span>
                            </div>

                            <div className="mt-2 flex items-start gap-2 text-xs text-gray-500">
                              <MapPin
                                size={14}
                                className="mt-0.5 shrink-0"
                              />

                              <span>{item.location}</span>
                            </div>
                          </div>
                        </div>

                        {/* Status */}

                        <span
                          className={`rounded-full border px-4 py-2 text-[10px] font-semibold tracking-[0.15em] ${
                            item.current
                              ? "border-[#38d9ff]/30 bg-[#38d9ff]/10 text-[#38d9ff]"
                              : "border-white/10 bg-white/[0.04] text-gray-400"
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      {/* ========================================
                          DEGREE NAME
                      ======================================== */}

                      <h4 className="max-w-2xl text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl">
                        {item.degree}
                      </h4>

                      {/* ========================================
                          UNIVERSITY LINK
                      ======================================== */}

                      <a
                        href={item.institutionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${item.institution} official website`}
                        className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-medium text-[#38d9ff] transition-all duration-300 hover:gap-3 hover:text-white focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38d9ff]"
                      >
                        <span>{item.institution}</span>

                        <ArrowUpRight
                          size={16}
                          strokeWidth={1.7}
                          className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        />
                      </a>

                      {/* ========================================
                          CGPA - ONLY FOR BCA
                      ======================================== */}

                      {item.cgpa && (
                        <div className="mt-4">
                          <div className="inline-flex w-fit items-center gap-3 rounded-xl border border-[#38d9ff]/20 bg-[#38d9ff]/[0.045] px-4 py-3">
                            <Award
                              size={19}
                              className="text-[#38d9ff]"
                            />

                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-medium uppercase tracking-[0.12em] text-gray-400">
                                CGPA
                              </span>

                              <span className="text-sm font-semibold text-white">
                                {item.cgpa}
                              </span>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* ========================================
                          DESCRIPTION
                      ======================================== */}

                      <p className="mt-6 max-w-3xl text-sm leading-8 text-gray-400">
                        {item.description}
                      </p>

                      {/* ========================================
                          ACADEMIC TAGS
                      ======================================== */}

                      <div className="mt-8 flex flex-wrap gap-2">
                        {item.details.map((detail) => (
                          <span
                            key={detail}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-xs text-gray-400 transition-colors duration-300 hover:border-[#38d9ff]/30 hover:text-[#38d9ff]"
                          >
                            {detail}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ========================================
            PRACTICAL DEVELOPMENT
        ======================================== */}

        <div className="education-reveal mt-20">
          {/* Heading */}

          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#38d9ff]/20 bg-[#38d9ff]/[0.06] text-[#38d9ff]">
              <Code2 size={23} />
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white sm:text-2xl">
                Practical Development
              </h3>

              <p className="mt-1 text-xs text-gray-500">
                Learning by building
              </p>
            </div>
          </div>

          {/* ========================================
              PRACTICAL DEVELOPMENT NEON CARD
          ======================================== */}

          <div className="education-neon-card group relative isolate rounded-[28px] p-[1.5px]">
            {/* Rotating Neon Border */}

            <div
              aria-hidden="true"
              className="education-neon-border pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
            >
              <div className="education-neon-beam" />
            </div>

            {/* Inner Card */}

            <div className="relative z-10 overflow-hidden rounded-[26px] bg-[#10141c] p-7 sm:p-10">
              {/* Background Grid */}

              <div
                aria-hidden="true"
                className="education-grid-bg pointer-events-none absolute inset-0 opacity-30"
              />

              {/* Background Glow */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#38d9ff]/[0.035] blur-[80px] transition-all duration-500 group-hover:bg-[#38d9ff]/[0.08]"
              />

              <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                {/* Text Content */}

                <div className="max-w-2xl">
                  <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#38d9ff]">
                    <Sparkles size={15} />

                    Continuous Learning
                  </div>

                  <h4 className="text-2xl font-bold text-white sm:text-3xl">
                    Turning knowledge into real-world solutions.
                  </h4>

                  <p className="mt-5 text-sm leading-8 text-gray-400">
                    Alongside my academic studies, I continue
                    developing my technical skills through
                    hands-on programming, web development,
                    mobile application development, and
                    project-based learning.
                  </p>
                </div>

                {/* Decorative Icon */}

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[24px] border border-[#38d9ff]/20 bg-[#38d9ff]/[0.06] text-[#38d9ff]">
                  <Code2
                    size={36}
                    strokeWidth={1.3}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================
            BOTTOM STATEMENT
        ======================================== */}

        <div className="education-reveal mt-14 flex items-center gap-4 border-t border-white/[0.08] pt-8">
          <span className="h-[1px] w-10 bg-[#38d9ff]" />

          <p className="text-xs uppercase tracking-[0.18em] text-gray-500 sm:text-sm">
            Always learning. Always evolving.
          </p>
        </div>
      </div>
    </section>
  );
}
