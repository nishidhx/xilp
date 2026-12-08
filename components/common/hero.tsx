"use client";
import { contactLinks } from "@/config/site";
import { CalendarDays, Mail } from "lucide-react";
import { Caveat } from "next/font/google";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Spotify } from "../personal/spotify";
import { Tooltip, TooltipContent, TooltipTrigger } from "../[ui]/tooltip";
import { Socials } from "../personal/social-buttons";
import { Container } from "./container";

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
});

const ROLES = [
  "Full Stack Engineer",
  "Open Source Contributor",
  "ML Engineer",
  "Mathematics Enthusiast",
  "Freelancer",
] as const;

export const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [phase, setPhase] = useState<"visible" | "exiting" | "entering">("visible");

  useEffect(() => {
    let exitTimer: number | undefined;
    let enterTimer: number | undefined;

    const interval = window.setInterval(() => {
      setPhase("exiting");

      exitTimer = window.setTimeout(() => {
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        setPhase("entering");

        enterTimer = window.setTimeout(() => {
          setPhase("visible");
        }, 30);
      }, 280);
    }, 2600);

    return () => {
      window.clearInterval(interval);
      if (exitTimer !== undefined) window.clearTimeout(exitTimer);
      if (enterTimer !== undefined) window.clearTimeout(enterTimer);
    };
  }, []);

  return (
    <Container className="mx-auto w-full pt-14 md:max-w-2xl px-4 animate-in-up">
      <section className="flex flex-col sm:flex-row items-center sm:items-stretch gap-6">
        <div className="relative shrink-0 sm:ml-10 md:ml-0">
          <Tooltip>
            <TooltipTrigger asChild>
              <a
                href="mailto:xnishidh.codes@gmail.com?subject=Hiring%20Inquiry"
                aria-label="Hire me — send an email to xnishidh.codes@gmail.com"
                className="group/hire absolute -top-6 -left-16 sm:-top-7 sm:-left-12 md:-left-14 lg:-left-18 z-20 flex flex-col items-center select-none text-[#71717a] hover:text-zinc-300 light:text-zinc-500 light:hover:text-zinc-800 transition-colors duration-200"
              >
                <span
                  className={`${caveat.className} -rotate-12 text-base sm:text-lg font-bold tracking-wide leading-none whitespace-nowrap`}
                >
                  HIRE ME
                </span>
                <svg
                  width="46"
                  height="36"
                  viewBox="0 0 64 52"
                  fill="none"
                  aria-hidden="true"
                  className="-mt-0.5 translate-x-2 transition-transform duration-200 group-hover/hire:-translate-y-0.5"
                >
                  <path
                    d="M 56 46 C 32 44, 18 30, 22 10"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 14 18 L 22 8 L 30 18"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            </TooltipTrigger>
            <TooltipContent>
              <p>Available for hire — xnishidh.codes@gmail.com</p>
            </TooltipContent>
          </Tooltip>

          <Image
            className="rounded-full border-2 border-slate-100/10 size-25 hover:-translate-y-2 transition-transform duration-300"
            src="https://res.cloudinary.com/ddyqtrozr/image/upload/v1795612134/cropped_circle_image_zjtcfb.png"
            alt="nishidh"
            loading="eager"
            width={100}
            height={100}
          />

          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-20 h-1 bg-white/30 blur-md rounded-full" />
        </div>

        <div className="text-center flex flex-col justify-center  sm:text-left">
          <h1 className="text-xl sm:text-2xl font-semibold light:text-black">
            Nishidh Singh <span className="text-secondary">( xnishidh )</span>
          </h1>

          <div className="mt-1.5 flex h-6 items-center justify-center sm:justify-start">
            <span
              className="whitespace-nowrap text-sm sm:text-base text-secondary will-change-[opacity,filter,transform]"
              style={{
                opacity: phase === "visible" ? 1 : 0,
                filter: phase === "visible" ? "blur(0px)" : "blur(8px)",
                transform:
                  phase === "exiting"
                    ? "translateY(-5px)"
                    : phase === "entering"
                      ? "translateY(5px)"
                      : "translateY(0px)",
                transition:
                  phase === "entering"
                    ? "none"
                    : "opacity 280ms ease, filter 280ms ease, transform 280ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
              aria-live="polite"
            >
              {ROLES[roleIndex]}
            </span>
          </div>
        </div>
      </section>

      <div className="mt-2 sm:mt-3 flex flex-row items-center justify-center sm:justify-start gap-3">
        <p className="text-secondary">I like building cool stuffs</p>

        <Tooltip>
          <TooltipTrigger asChild>
            <button>
              <Spotify />
            </button>
          </TooltipTrigger>
          <TooltipContent>
            <p>click to play music</p>
          </TooltipContent>
        </Tooltip>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
        <a
          href={contactLinks.bookCallUrl}
          target={contactLinks.bookCallUrl.startsWith("http") ? "_blank" : undefined}
          rel={contactLinks.bookCallUrl.startsWith("http") ? "noopener noreferrer" : undefined}
          className="inline-flex items-center gap-2 rounded-[10px] bg-[#d4d4d4] px-3 py-1 text-sm font-medium text-[#111111] transition-all duration-150 hover:bg-[#e4e4e7] active:scale-[0.98] light:bg-zinc-900 light:text-white light:hover:bg-zinc-800"
        >
          <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
          <span>Book an intro call</span>
        </a>

        <a
          href={contactLinks.sendEmailUrl}
          className="inline-flex items-center gap-2 rounded-[10px] border border-white/10 bg-[#1f1f21] px-3 py-1 text-sm font-medium text-zinc-200 transition-all duration-150 hover:bg-[#2a2a2d] active:scale-[0.98] light:border-zinc-200 light:bg-zinc-100 light:text-zinc-900 light:hover:bg-zinc-200"
        >
          <Mail className="size-4 shrink-0" aria-hidden="true" />
          <span>Send an email</span>
        </a>
      </div>

      <div className="mt-2">
        <Socials />
      </div>
    </Container>
  );
};
