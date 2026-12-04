
"use client";

import { useRef } from "react";
import {
  ArrowUpRight,
  ExternalLink,
  MapPinned,
  Sparkles,
  LockKeyhole,
  Clock3,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const technologies = [
  "React Native",
  "Expo",
  "TypeScript",
  "MapLibre",
  "Node.js",
  "Supabase",
];

function ComingSoonCard({ number }: { number: string }) {
  return (
    <article className="project-card project-neon-card group relative rounded-[28px] p-[1.5px]">
      <div
        aria-hidden="true"
        className="project-neon-border pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
      >
        <div className="project-neon-beam" />
      </div>

      <div className="relative z-10 flex h-full min-h-[430px] flex-col overflow-hidden rounded-[26px] bg-[#10141c] sm:min-h-[480px]">
        {/* Background */}
        <div className="project-grid-bg pointer-events-none absolute inset-0 opacity-30" />

        <div className="pointer-events-none absolute left-1/2 top-[42%] h-60 w-60 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#38d9ff]/[0.07] blur-[85px] transition-all duration-700 group-hover:scale-125 group-hover:bg-[#38d9ff]/[0.13]" />

        {/* Top Information */}
        <div className="relative z-10 flex items-center justify-between px-7 pt-7 sm:px-9">
          <span className="font-mono text-xs tracking-[0.2em] text-gray-500">
            PROJECT / {number}
          </span>

          <span className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#38d9ff]/75">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38d9ff]" />
            Upcoming
          </span>
        </div>

        {/* Animated Visual */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
          <div className="relative mb-10 flex h-40 w-40 items-center justify-center sm:h-44 sm:w-44">
            {/* Orbit Rings */}
            <div className="project-orbit absolute inset-0 rounded-full border border-[#38d9ff]/15" />

            <div className="project-orbit-reverse absolute inset-5 rounded-full border border-dashed border-[#38d9ff]/25" />

            <div className="absolute inset-10 rounded-full border border-[#38d9ff]/10" />

            {/* Floating Lock */}
            <div className="coming-soon-float relative z-10 flex h-24 w-24 items-center justify-center rounded-[26px] border border-[#38d9ff]/30 bg-[#38d9ff]/[0.07] text-[#38d9ff] shadow-[0_0_45px_rgba(56,217,255,0.12)] transition-all duration-500 group-hover:border-[#38d9ff]/60 group-hover:shadow-[0_0_65px_rgba(56,217,255,0.2)]">
              <LockKeyhole size={42} strokeWidth={1.3} />
            </div>
          </div>

          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-7 bg-[#38d9ff]/50" />
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#38d9ff]">
              Work in Progress
            </span>
            <span className="h-px w-7 bg-[#38d9ff]/50" />
          </div>

          <h3 className="coming-soon-title text-3xl font-bold tracking-[-0.055em] text-white sm:text-4xl">
            COMING
            <br />
            <span className="text-[#38d9ff]">SOON.</span>
          </h3>

          <p className="mt-5 max-w-[280px] text-sm leading-7 text-gray-400">
            Something new is on the horizon.
            Stay tuned for what&apos;s next.
          </p>
        </div>

        {/* Bottom */}
        <div className="relative z-10 mx-7 flex items-center justify-between border-t border-white/[0.08] py-6 sm:mx-9">
          <span className="flex items-center gap-2 text-xs text-gray-500">
            <Clock3 size={15} className="text-[#38d9ff]/60" />
            Reveal pending
          </span>

          <Sparkles
            size={18}
            className="text-[#38d9ff]/50 transition-all duration-500 group-hover:rotate-45 group-hover:text-[#38d9ff]"
          />
        </div>

        {/* Decorative Scan Line */}
        <div
          aria-hidden="true"
          className="coming-soon-scan pointer-events-none absolute inset-x-0 top-0 z-0 h-px bg-gradient-to-r from-transparent via-[#38d9ff]/50 to-transparent"
        />
      </div>
    </article>
  );
}

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      gsap.from(".projects-reveal", {
        y: 45,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 78%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".project-card").forEach((card) => {
        gsap.from(card, {
          y: 70,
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
      id="projects"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#08090d] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-1/4 h-[550px] w-[550px] rounded-full bg-[#38d9ff]/[0.035] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Label */}
        <div className="projects-reveal mb-6 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#38d9ff]" />

          <span className="text-xs uppercase tracking-[0.25em] text-gray-400">
            03 / Selected Work
          </span>
        </div>

        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-7 lg:mb-20 lg:flex-row lg:items-end">
          <h2 className="projects-reveal text-[clamp(2.7rem,7vw,6rem)] font-bold leading-[1.05] tracking-[-0.065em] text-white">
            FEATURED
            <br />
            <span className="text-[#38d9ff]">
              PROJECTS.
            </span>
          </h2>

          <p className="projects-reveal max-w-md text-sm leading-7 text-gray-400 sm:text-base">
            A selection of applications and ideas where I
            explore technology, solve problems, and turn
            concepts into meaningful digital experiences.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid gap-7 lg:grid-cols-2">
          {/* ========================================
              PROJECT 01 - DISASTER MAPPING APP
          ======================================== */}

          <article className="project-card project-neon-card group relative rounded-[28px] p-[1.5px] lg:col-span-2">
            {/* Animated Neon Border */}
            <div
              aria-hidden="true"
              className="project-neon-border pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
            >
              <div className="project-neon-beam" />
            </div>

            {/* Inner Card */}
            <div className="relative z-10 flex h-full flex-col overflow-hidden rounded-[26px] bg-[#10141c] lg:flex-row">
              {/* Project Visual */}
              <div className="project-visual relative flex min-h-[260px] items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#0b111a] lg:min-h-[400px] lg:w-[48%] lg:border-b-0 lg:border-r">
                <div className="project-grid-bg absolute inset-0 opacity-50" />

                <div className="pointer-events-none absolute h-52 w-52 rounded-full bg-[#38d9ff]/10 blur-[75px] transition-all duration-700 group-hover:scale-150 group-hover:bg-[#38d9ff]/20" />

                <div className="project-orbit absolute h-[220px] w-[220px] rounded-full border border-[#38d9ff]/15 sm:h-[270px] sm:w-[270px]" />

                <div className="project-orbit-reverse absolute h-[165px] w-[165px] rounded-full border border-dashed border-[#38d9ff]/25 sm:h-[205px] sm:w-[205px]" />

                <div className="project-main-icon relative z-10 flex h-28 w-28 items-center justify-center rounded-[30px] border border-[#38d9ff]/35 bg-[#38d9ff]/[0.07] text-[#38d9ff] shadow-[0_0_45px_rgba(56,217,255,0.12)] sm:h-32 sm:w-32">
                  <MapPinned size={58} strokeWidth={1.2} />
                </div>

                <span className="absolute bottom-5 left-6 font-mono text-xs tracking-[0.2em] text-gray-500">
                  PROJECT / 01
                </span>

                <div className="absolute right-6 top-6 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#38d9ff]" />

                  <span className="text-[10px] uppercase tracking-[0.18em] text-gray-500">
                    IN DEVELOPMENT
                  </span>
                </div>
              </div>

              {/* Project Content */}
              <div className="relative flex flex-1 flex-col p-7 sm:p-9 lg:justify-center lg:p-12">
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#38d9ff] sm:text-xs">
                    DISASTER MANAGEMENT / MOBILE APP
                  </span>

                  <ArrowUpRight
                    size={21}
                    className="text-gray-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#38d9ff]"
                  />
                </div>

                <h3 className="mb-5 text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
                  Crowd Sensed Post Disaster Map Construction
                </h3>

                <p className="mb-8 max-w-xl text-sm leading-7 text-gray-400">
                  A collaborative disaster mapping application
                  that uses smartphone movement traces,
                  crowdsourced incident reports, and
                  opportunistic networking concepts to help
                  construct maps when conventional connectivity
                  is unreliable.
                </p>

                {/* Technology Tags */}
                <div className="mb-9 flex flex-wrap gap-2">
                  {technologies.map((technology) => (
                    <span
                      key={technology}
                      className="project-tech-tag rounded-lg border border-white/[0.09] bg-white/[0.035] px-3 py-2 text-xs text-gray-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-white/[0.08] pt-6">
                  <span className="inline-flex items-center gap-2 text-xs text-gray-500">
                    <FaGithub size={16} />
                    Source link not added
                  </span>

                  <Sparkles
                    size={17}
                    className="ml-auto text-[#38d9ff]/40"
                  />
                </div>
              </div>
            </div>
          </article>

          {/* ========================================
              PROJECT 02 & 03 - COMING SOON
          ======================================== */}

          <ComingSoonCard number="02" />
          <ComingSoonCard number="03" />
        </div>

        {/* Bottom Statement */}
        <div className="projects-reveal mt-12 flex items-center gap-4 border-t border-white/[0.08] pt-8">
          <span className="h-[1px] w-10 bg-[#38d9ff]" />

          <p className="text-xs uppercase tracking-[0.18em] text-gray-500 sm:text-sm">
            Built with curiosity. Driven by purpose.
          </p>
        </div>
      </div>
    </section>
  );
}
