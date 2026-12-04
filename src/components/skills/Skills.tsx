
"use client";

import { useRef } from "react";
import type { IconType } from "react-icons";
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPhp,
  SiMongodb,
  SiMysql,
  SiC,
  SiCplusplus,
  SiPython,
  SiGit,
  SiGithub,
} from "react-icons/si";

import {
  Code2,
  Server,
  Database,
  Wrench,
  ArrowUpRight,
  Coffee,
} from "lucide-react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Technology = {
  name: string;
  icon: IconType | typeof Coffee;
  color: string;
};

const skillGroups: {
  number: string;
  title: string;
  subtitle: string;
  icon: typeof Code2;
  skills: Technology[];
}[] = [
  {
    number: "01",
    title: "Frontend Development",
    subtitle: "Building modern user interfaces",
    icon: Code2,
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss, color: "#1572B6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    number: "02",
    title: "Backend Development",
    subtitle: "Developing application logic & APIs",
    icon: Server,
    skills: [
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#FFFFFF" },
      { name: "PHP", icon: SiPhp, color: "#777BB4" },
    ],
  },
  {
    number: "03",
    title: "Databases",
    subtitle: "Working with application data",
    icon: Database,
    skills: [
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
    ],
  },
  {
    number: "04",
    title: "Programming & Tools",
    subtitle: "Languages and development workflow",
    icon: Wrench,
    skills: [
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Java (Basics)", icon: Coffee, color: "#F89820" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    ],
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      gsap.from(".skills-reveal", {
        y: 45,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".skill-card").forEach(
        (card) => {
          gsap.from(card, {
            y: 55,
            opacity: 0,
            duration: 0.85,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 92%",
              once: true,
            },
          });
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="
        relative isolate overflow-hidden
        bg-[#08090d]
        px-5 py-24
        sm:px-8
        lg:px-12 lg:py-32
      "
    >
      {/* Background Glow */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          right-[-180px] top-[20%]
          h-[500px] w-[500px]
          rounded-full
          bg-[#38d9ff]/[0.035]
          blur-[110px]
        "
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Label */}
        <div className="skills-reveal mb-6 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#38d9ff]" />

          <span className="text-xs uppercase tracking-[0.25em] text-gray-400">
            02 / Skills & Expertise
          </span>
        </div>

        {/* Heading */}
        <div className="mb-14 flex flex-col justify-between gap-6 lg:mb-20 lg:flex-row lg:items-end">
          <h2
            className="
              skills-reveal
              text-[clamp(2.7rem,7vw,6rem)]
              font-bold leading-[1.05]
              tracking-[-0.065em]
              text-white
            "
          >
            MY TECH
            <br />
            <span className="text-[#38d9ff]">
              ARSENAL.
            </span>
          </h2>

          <p className="skills-reveal max-w-md text-sm leading-7 text-gray-400 sm:text-base">
            A collection of technologies and tools I use
            to build applications, explore ideas, and
            continuously improve my development skills.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <div
                key={group.number}
                className="
                  skill-card skill-neon-card
                  group relative
                  rounded-[26px]
                  p-[1.5px]
                  transition-transform duration-500
                  hover:-translate-y-2
                "
              >
                {/* Rotating Neon Border */}
                <div
                  aria-hidden="true"
                  className="
                    skill-neon-border
                    pointer-events-none
                    absolute inset-0
                    overflow-hidden
                    rounded-[26px]
                  "
                >
                  <div className="skill-neon-beam" />
                </div>

                {/* Card Content */}
                <div
                  className="
                    relative z-10
                    flex h-full flex-col
                    rounded-[24px]
                    bg-[#10141c]
                    p-6 sm:p-8
                  "
                >
                  {/* Card Header */}
                  <div className="mb-8 flex items-start justify-between gap-4">
                    <div
                      className="
                        flex h-14 w-14
                        items-center justify-center
                        rounded-2xl
                        border border-[#38d9ff]/20
                        bg-[#38d9ff]/[0.07]
                        text-[#38d9ff]
                        transition-all duration-500
                        group-hover:border-[#38d9ff]/60
                        group-hover:bg-[#38d9ff]/[0.13]
                      "
                    >
                      <Icon size={26} strokeWidth={1.7} />
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-gray-600">
                        {group.number} / 04
                      </span>

                      <ArrowUpRight
                        size={19}
                        className="
                          text-gray-600
                          transition-all duration-300
                          group-hover:-translate-y-1
                          group-hover:translate-x-1
                          group-hover:text-[#38d9ff]
                        "
                      />
                    </div>
                  </div>

                  {/* Card Title */}
                  <h3 className="mb-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {group.title}
                  </h3>

                  <p className="mb-7 text-sm text-gray-500">
                    {group.subtitle}
                  </p>

                  {/* Technology Tags */}
                  <div className="relative z-20 mt-auto flex flex-wrap gap-3">
                    {group.skills.map((skill) => {
                      const TechIcon = skill.icon;

                      return (
                        <div
                          key={skill.name}
                          className="skill-tech-item relative"
                        >
                          {/* Original Technology Tag */}
                          <span
                            className="
                              skill-tech-label
                              relative inline-flex
                              cursor-default items-center
                              rounded-xl
                              border border-white/[0.10]
                              bg-white/[0.04]
                              px-4 py-2.5
                              text-xs font-medium
                              text-gray-300
                              sm:text-sm
                            "
                          >
                            {skill.name}
                          </span>

                          {/* Animated Logo Preview */}
                          <div
                            className="
                              skill-logo-preview
                              pointer-events-none
                              absolute bottom-[calc(100%+12px)]
                              left-1/2 z-50
                              flex w-[132px]
                              flex-col items-center
                              gap-3
                              rounded-2xl
                              border border-[#38d9ff]/45
                              bg-[#0b1420]/95
                              px-4 py-5
                              text-center
                            "
                          >
                            <div
                              className="skill-logo-icon"
                              style={{
                                color: skill.color,
                              }}
                            >
                              <TechIcon size={43} />
                            </div>

                            <span className="text-xs font-semibold text-white">
                              {skill.name}
                            </span>

                            {/* Small Glow Line */}
                            <div className="h-[2px] w-12 rounded-full bg-[#38d9ff]/70" />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Decorative Number */}
                  <div
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute -bottom-2 right-3
                      select-none
                      text-[100px] font-bold
                      leading-none tracking-tighter
                      text-white/[0.025]
                      transition-colors duration-500
                      group-hover:text-[#38d9ff]/[0.05]
                    "
                  >
                    {group.number}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Statement */}
        <div className="skills-reveal mt-12 flex items-center gap-4 border-t border-white/[0.08] pt-8">
          <span className="h-[1px] w-10 bg-[#38d9ff]" />

          <p className="text-xs uppercase tracking-[0.18em] text-gray-500 sm:text-sm">
            Always learning. Always building.
          </p>
        </div>
      </div>
    </section>
  );
}
