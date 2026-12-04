
"use client";

import { useRef } from "react";
import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  Download,
} from "lucide-react";

import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import HeroScene from "../three/HeroScene";

gsap.registerPlugin(useGSAP);

export default function Hero() {
  const container = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      gsap.set(".hero-label", {
        autoAlpha: 0,
        y: 30,
      });

      gsap.set(".hero-line", {
        autoAlpha: 0,
        yPercent: 110,
      });

      gsap.set(".hero-description", {
        autoAlpha: 0,
        y: 30,
      });

      gsap.set(".hero-button", {
        autoAlpha: 0,
        scale: 0.8,
      });

      gsap.set(".hero-scroll", {
        autoAlpha: 0,
        y: 20,
      });

      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.to(".hero-label", {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
      })
        .to(
          ".hero-line",
          {
            autoAlpha: 1,
            yPercent: 0,
            duration: 1.4,
            stagger: 0.35,
          },
          "+=0.2"
        )
        .to(
          ".hero-description",
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
          },
          "-=0.5"
        )
        .to(
          ".hero-button",
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.8,
            stagger: 0.15,
          },
          "-=0.5"
        )
        .to(
          ".hero-scroll",
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.7,
          },
          "-=0.3"
        );
    },
    { scope: container }
  );

  return (
    <section
      id="home"
      ref={container}
      className="
        relative isolate mx-auto
        flex min-h-[calc(100svh-80px)]
        max-w-7xl flex-col
        justify-start
        px-5 pb-12 pt-16
        sm:px-8
        lg:min-h-[calc(100svh-100px)]
        lg:justify-center
        lg:px-12 lg:pb-12 lg:pt-12
      "
    >
      {/* DESKTOP 3D GLOBE */}
      <div className="pointer-events-none absolute inset-0 hidden lg:block">
        <HeroScene />
      </div>

      {/* DEVELOPER LABEL */}
      <div className="hero-label relative z-10 mb-6 flex items-center gap-3 lg:mb-8">
        <span className="h-2 w-2 shrink-0 rounded-full bg-[#38d9ff]" />

        <p className="text-[9px] uppercase tracking-[0.16em] text-gray-400 sm:text-xs sm:tracking-[0.25em]">
          Software Developer / Creative Coder
        </p>
      </div>

      {/* ANIMATED HEADING */}
      <h1
        className="
          relative z-10
          text-[clamp(2.35rem,9.2vw,4.5rem)]
          font-bold leading-[1.08]
          tracking-[-0.065em]
          lg:text-[clamp(3rem,8vw,7rem)]
        "
      >
        <span className="block overflow-hidden">
          <span className="hero-line block">
            BUILDING
          </span>
        </span>

        <span className="block overflow-hidden">
          <span className="hero-line block">
            DIGITAL
          </span>
        </span>

        <span className="block overflow-hidden">
          <span className="hero-line block text-[#38d9ff]">
            EXPERIENCES.
          </span>
        </span>
      </h1>

      {/* MOBILE / TABLET GLOBE */}
      <div
        className="
          relative z-0 mt-3
          h-[260px] w-full
          sm:h-[340px]
          lg:hidden
        "
      >
        <HeroScene />
      </div>

      {/* DESCRIPTION AND CTA BUTTONS */}
      <div
        className="
          relative z-10 mt-4
          flex max-w-3xl flex-col
          gap-7
          sm:mt-6
          lg:mt-10 lg:gap-8
          md:flex-row md:items-end md:justify-between
        "
      >
        <p className="hero-description max-w-md text-sm leading-7 text-gray-400 sm:text-base">
          I&apos;m Nadia Chand Mondal, a developer passionate
          about building modern, interactive and meaningful
          digital experiences.
        </p>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          {/* EXPLORE MY WORK */}
          <Link
            href="/#projects"
            className="
              hero-button group
              inline-flex w-fit shrink-0
              items-center justify-center gap-3
              rounded-full bg-[#38d9ff]
              px-6 py-4
              text-sm font-semibold text-black
              transition-all duration-300
              hover:scale-105
              hover:shadow-[0_0_30px_rgba(56,217,255,0.3)]
            "
          >
            Explore My Work

            <ArrowUpRight
              size={19}
              className="
                transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
            />
          </Link>

          {/* DOWNLOAD RESUME */}
          <a
            href="/Nadia_Chand_Mondal_Resume.pdf"
            download="Nadia_Chand_Mondal_Resume.pdf"
            className="
              hero-button group
              inline-flex w-fit shrink-0
              items-center justify-center gap-3
              rounded-full
              border border-white/20
              bg-white/[0.04]
              px-6 py-4
              text-sm font-semibold text-white
              transition-all duration-300
              hover:scale-105
              hover:border-[#38d9ff]/60
              hover:bg-[#38d9ff]/10
              hover:text-[#38d9ff]
              hover:shadow-[0_0_30px_rgba(56,217,255,0.12)]
            "
          >
            Download Resume

            <Download
              size={18}
              className="
                transition-transform duration-300
                group-hover:translate-y-1
              "
            />
          </a>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div
        className="
          hero-scroll relative z-10
          mt-12 flex items-center gap-3
          text-[10px] uppercase
          tracking-[0.25em] text-gray-500
          lg:mt-20 lg:text-xs
        "
      >
        <ArrowDown size={16} />
        Scroll to Explore
      </div>
    </section>
  );
}
