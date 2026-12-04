
"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";

import {
  ArrowUpRight,
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/* ========================================
   CONTACT COMPONENT
======================================== */

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");

  const [errorMessage, setErrorMessage] = useState("");

  /* ========================================
     GSAP SCROLL ANIMATION
  ======================================== */

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reducedMotion) return;

      gsap.from(".contact-reveal", {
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
    },
    { scope: sectionRef }
  );

  /* ========================================
     HANDLE FORM SUBMISSION
     WEB3FORMS DIRECT API
  ======================================== */

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (status === "sending") return;

    setStatus("sending");
    setErrorMessage("");

    try {
      const accessKey =
        process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

      if (!accessKey) {
        throw new Error(
          "Web3Forms access key is missing. Check your .env.local file."
        );
      }

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: form.name.trim(),
            email: form.email.trim(),
            message: form.message.trim(),
            subject: "New Message from NADIA.DEV Portfolio",
            from_name: "NADIA.DEV Portfolio",
            botcheck: "",
          }),
        }
      );

      const contentType =
        response.headers.get("content-type") || "";

      if (!contentType.includes("application/json")) {
        throw new Error(
          "Email service returned an unexpected response. Please try again."
        );
      }

      const result: {
        success?: boolean;
        message?: string;
      } = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Unable to send your message. Please try again."
        );
      }

      setStatus("success");

      setForm({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("Contact Form Error:", error);

      setStatus("error");

      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  }

  /* ========================================
     CONTACT SECTION
  ======================================== */

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-[#08090d] px-5 py-24 sm:px-8 lg:px-12 lg:py-32"
    >
      {/* BACKGROUND GLOW */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 h-[500px] w-[500px] rounded-full bg-[#38d9ff]/[0.04] blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* SECTION LABEL */}

        <div className="contact-reveal mb-6 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[#38d9ff]" />

          <span className="text-xs uppercase tracking-[0.25em] text-gray-400">
            05 / Get In Touch
          </span>
        </div>

        {/* MAIN HEADING */}

        <div className="mb-16 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <h2 className="contact-reveal text-[clamp(2.7rem,7vw,6rem)] font-bold leading-[1.05] tracking-[-0.065em] text-white">
            LET&apos;S
            <br />
            <span className="text-[#38d9ff]">
              CONNECT.
            </span>
          </h2>

          <p className="contact-reveal max-w-md text-sm leading-7 text-gray-400 sm:text-base">
            Have a question, an idea, or an opportunity?
            Feel free to reach out. I would love to hear
            from you.
          </p>
        </div>

        {/* MAIN GRID */}

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          {/* ========================================
              LEFT SIDE - CONTACT INFORMATION
          ======================================== */}

          <div className="contact-reveal flex flex-col gap-7">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#38d9ff]">
                CONTACT INFORMATION
              </span>

              <h3 className="mt-5 text-3xl font-bold text-white">
                Let&apos;s build something meaningful.
              </h3>

              <p className="mt-5 max-w-md text-sm leading-8 text-gray-400">
                I&apos;m always interested in learning,
                collaborating, and exploring new
                opportunities in software development.
              </p>
            </div>

            {/* EMAIL CARD */}

            <a
              href="mailto:nadiachandm@gmail.com"
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#10141c] p-5 transition-colors duration-300 hover:border-[#38d9ff]/40"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#38d9ff]/10 text-[#38d9ff]">
                <Mail size={22} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-xs text-gray-500">
                  EMAIL ME
                </p>

                <p className="mt-1 break-all text-sm font-medium text-white">
                  nadiachandm@gmail.com
                </p>
              </div>

              <ArrowUpRight
                size={19}
                className="shrink-0 text-[#38d9ff]"
              />
            </a>

            {/* SOCIAL LINKS */}

            <div>
              <p className="mb-4 text-xs uppercase tracking-[0.2em] text-gray-500">
                FIND ME ONLINE
              </p>
              
              <div className="flex flex-wrap gap-3">
                
                {/* GITHUB */}
                
                <a
                href="https://github.com/Nadiachandmondal"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit my GitHub profile"
                className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#38d9ff]/50 hover:bg-[#38d9ff]/10 hover:text-[#38d9ff]"
                
                >
                  
                  <FaGithub size={20} />
                  GitHub
                  <ArrowUpRight
                  size={16}
                  className="opacity-50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                  />
                  </a>
                  
                  {/* LINKEDIN */}
                  <a
                  href="https://www.linkedin.com/in/nadia-chand-mondal-7b8698274/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my LinkedIn profile"
                  className="group inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm text-gray-300 transition-all duration-300 hover:-translate-y-1 hover:border-[#38d9ff]/50 hover:bg-[#38d9ff]/10 hover:text-[#38d9ff]"
                  >

                   <FaLinkedin size={20} />
                   
                   LinkedIn
                   <ArrowUpRight
                   size={16}
                   className="opacity-50 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                   />
                   </a>
                   </div>
                   
                   </div>
                   </div>

          {/* ========================================
              RIGHT SIDE - CONTACT FORM
          ======================================== */}

          <div className="contact-reveal contact-neon-card group relative isolate rounded-[28px] p-[1.5px]">
            {/* ROTATING NEON BORDER */}

            <div
              aria-hidden="true"
              className="contact-neon-border pointer-events-none absolute inset-0 overflow-hidden rounded-[28px]"
            >
              <div className="contact-neon-beam" />
            </div>

            {/* INNER CARD */}

            <div className="relative z-10 overflow-hidden rounded-[26px] bg-[#10141c] p-6 sm:p-9 lg:p-11">
              <div className="relative z-10">
                {/* FORM HEADING */}

                <div className="mb-9 flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      Send a message
                    </h3>

                    <p className="mt-2 text-sm text-gray-500">
                      Fill out the form below.
                    </p>
                  </div>

                  <Send
                    size={25}
                    className="text-[#38d9ff]"
                  />
                </div>

                {/* CONTACT FORM */}

                <form
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* NAME + EMAIL */}

                  <div className="grid gap-6 sm:grid-cols-2">
                    {/* NAME */}

                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-3 block text-xs font-medium uppercase tracking-[0.15em] text-gray-400"
                      >
                        Your Name
                      </label>

                      <input
                        id="contact-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={100}
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm({
                            ...form,
                            name: e.target.value,
                          });

                          if (status !== "sending") {
                            setStatus("idle");
                          }
                        }}
                        placeholder="Your full name"
                        className="contact-input w-full rounded-xl border border-white/10 bg-[#080d15] px-4 py-4 text-sm text-white outline-none placeholder:text-gray-600"
                      />
                    </div>

                    {/* EMAIL */}

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-3 block text-xs font-medium uppercase tracking-[0.15em] text-gray-400"
                      >
                        Email Address
                      </label>

                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={254}
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({
                            ...form,
                            email: e.target.value,
                          });

                          if (status !== "sending") {
                            setStatus("idle");
                          }
                        }}
                        placeholder="you@example.com"
                        className="contact-input w-full rounded-xl border border-white/10 bg-[#080d15] px-4 py-4 text-sm text-white outline-none placeholder:text-gray-600"
                      />
                    </div>
                  </div>

                  {/* MESSAGE */}

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-3 block text-xs font-medium uppercase tracking-[0.15em] text-gray-400"
                    >
                      Your Message
                    </label>

                    <textarea
                      id="contact-message"
                      required
                      minLength={10}
                      maxLength={5000}
                      rows={6}
                      value={form.message}
                      onChange={(e) => {
                        setForm({
                          ...form,
                          message: e.target.value,
                        });

                        if (status !== "sending") {
                          setStatus("idle");
                        }
                      }}
                      placeholder="Tell me about your idea or opportunity..."
                      className="contact-input w-full resize-y rounded-xl border border-white/10 bg-[#080d15] px-4 py-4 text-sm text-white outline-none placeholder:text-gray-600"
                    />
                  </div>

                  {/* SEND BUTTON */}

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#38d9ff] px-6 py-4 text-sm font-bold text-[#08090d] transition-all duration-300 hover:bg-white hover:shadow-[0_0_35px_rgba(56,217,255,0.3)] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "sending"
                      ? "Sending..."
                      : "Send Message"}

                    <ArrowUpRight size={19} />
                  </button>

                  {/* SUCCESS */}

                  {status === "success" && (
                    <p
                      role="status"
                      className="flex items-center gap-2 text-sm text-emerald-400"
                    >
                      <CheckCircle2 size={18} />
                      Message sent successfully!
                    </p>
                  )}

                  {/* ERROR */}

                  {status === "error" && (
                    <p
                      role="alert"
                      className="flex items-start gap-2 text-sm text-red-400"
                    >
                      <AlertCircle
                        size={18}
                        className="mt-0.5 shrink-0"
                      />
                      {errorMessage}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* ========================================
            FOOTER
        ======================================== */}

        <div className="contact-reveal mt-20 border-t border-white/10 pt-8 text-center">
          <p className="text-xs tracking-[0.15em] text-gray-500">
            © {new Date().getFullYear()} NADIA.DEV
          </p>
        </div>
      </div>
    </section>
  );
}
