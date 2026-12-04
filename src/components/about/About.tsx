
"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  GraduationCap,
  Code2,
  MapPin,
} from "lucide-react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const technologies = [
  "React",
  "Next.js",
  "JavaScript",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Tailwind CSS",
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      gsap.from(".about-reveal", {
        y: 45,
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

      gsap.from(".about-photo", {
        scale: 0.94,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="about"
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
          -left-48 top-1/3
          h-[450px] w-[450px]
          rounded-full
          bg-[#38d9ff]/[0.045]
          blur-[110px]
        "
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Label */}
        <div className="about-reveal mb-6 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#38d9ff]" />

          <span className="text-xs uppercase tracking-[0.25em] text-gray-400">
            01 / About Me
          </span>
        </div>

        {/* Main Heading */}
        <h2
          className="
            about-reveal mb-14
            text-[clamp(2.7rem,7vw,6rem)]
            font-bold leading-[1.05]
            tracking-[-0.065em]
            text-white
            lg:mb-20
          "
        >
          BEHIND THE
          <br />
          <span className="text-[#38d9ff]">CODE.</span>
        </h2>

        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          {/* ========================================
              PREMIUM NEON PORTRAIT
          ======================================== */}

          <div className="about-photo relative mx-auto w-full max-w-[440px]">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[400px]">
              {/* Soft Cyan Background Aura */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  -inset-5
                  rounded-[36px]
                  bg-[#38d9ff]/10
                  blur-[65px]
                "
              />

              {/* Premium Rotating Neon Border */}
              <div
                aria-hidden="true"
                className="
                  about-neon-ring
                  pointer-events-none
                  absolute inset-0
                  overflow-hidden
                  rounded-[28px]
                "
              >
                <div className="about-neon-beam" />
              </div>

              {/* Dark Border Gap */}
              <div className="absolute inset-[4px] rounded-[25px] bg-[#08090d]" />

              {/* Original Portrait */}
              <div
                className="
                  absolute inset-[9px]
                  overflow-hidden
                  rounded-[21px]
                  border border-[#38d9ff]/20
                  bg-[#101923]
                "
              >
                <Image
                  src="/a_crisp_cinematic_portrait_edit_of_the_same_young.png"
                  alt="Portrait of Nadia Chand Mondal"
                  fill
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="object-cover object-center"
                />

                {/* Subtle Bottom Gradient */}
                <div
                  aria-hidden="true"
                  className="
                    pointer-events-none absolute inset-0
                    bg-gradient-to-t
                    from-[#08090d]/25
                    via-transparent
                    to-transparent
                  "
                />
              </div>
            </div>

            {/* Floating Label */}
            <div
              className="
                relative z-10 mx-auto mt-7
                flex w-fit items-center gap-3
                rounded-full
                border border-[#38d9ff]/20
                bg-[#10151c]
                px-5 py-3
              "
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#38d9ff]" />

              <span className="text-xs font-medium text-white">
                Aspiring Software Developer
              </span>
            </div>
          </div>

          {/* ========================================
              ABOUT CONTENT
          ======================================== */}

          <div className="relative">
            {/* Small Heading */}
            <div className="about-reveal mb-5 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#38d9ff]">
              <Code2 size={16} />
              Get to Know Me
            </div>

            {/* Name */}
            <h3 className="about-reveal mb-7 text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl">
              Hi, I&apos;m
              <span className="text-[#38d9ff]">
                {" "}Nadia Chand Mondal.
              </span>
            </h3>

            {/* Biography */}
            <div className="about-reveal space-y-5 text-sm leading-8 text-gray-400 sm:text-base">
              <p>
                I&apos;m currently pursuing a Master of Computer
                Applications (MCA) at Adamas University, where
                I also completed my Bachelor of Computer
                Applications (BCA).
              </p>

              <p>
                I enjoy building modern web applications and
                learning new technologies through practical
                projects. My interests include frontend
                development, backend development, and creating
                interactive digital experiences.
              </p>

              <p>
                I&apos;m currently working on my MCA project,{" "}
                <span className="text-gray-200">
                  Crowd Sensed Post Disaster Map Construction
                  with the Help of Opportunistic Networks
                </span>
                , which explores crowdsourced mapping when
                conventional communication networks are disrupted.
              </p>

              <p>
                My goal is to become a software developer and
                continue improving my skills by learning,
                building, and solving real-world problems.
              </p>
            </div>

            {/* Education Details */}
            <div className="about-reveal mt-9 grid gap-4 border-t border-white/10 pt-7 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <GraduationCap
                  size={21}
                  className="mt-1 shrink-0 text-[#38d9ff]"
                />

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    Education
                  </p>

                  <p className="mt-1 text-sm font-medium text-white">
                    BCA Graduate / MCA Student
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin
                  size={21}
                  className="mt-1 shrink-0 text-[#38d9ff]"
                />

                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">
                    University
                  </p>

                  <p className="mt-1 text-sm font-medium text-white">
                    Adamas University
                  </p>
                </div>
              </div>
            </div>

            {/* Technology Tags */}
            <div className="about-reveal mt-9">
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-gray-500">
                Technologies I Work With
              </p>

              <div className="flex flex-wrap gap-2">
                {technologies.map((technology) => (
                  <span
                    key={technology}
                    className="
                      rounded-full
                      border border-white/10
                      bg-white/[0.035]
                      px-4 py-2
                      text-xs text-gray-300
                      transition-colors duration-300
                      hover:border-[#38d9ff]/40
                      hover:text-[#38d9ff]
                    "
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="about-reveal mt-10">
              <Link
                href="/#projects"
                className="
                  group inline-flex items-center gap-3
                  border-b border-[#38d9ff]
                  pb-2 text-sm font-semibold
                  text-[#38d9ff]
                  transition-colors hover:text-white
                "
              >
                Discover My Projects

                <ArrowUpRight
                  size={18}
                  className="
                    transition-transform duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
