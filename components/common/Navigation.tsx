"use client";
import { useEffect, useState } from "react";
import { useTheme } from "@/hooks/theme";
import { Moon, Sun } from "@/icons/theme-icon";
import Link from "next/link";
import { SerachBar } from "./search-bar";
import { Container } from "./container";
import cn from "@/utils/clsx";

export const Navigation = () => {
  const { currentTheme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 w-full bg-background/85 backdrop-blur-md border-b border-white/[0.06] light:border-black/[0.06]">
      <Container>
        <div
          className="navigation mx-auto flex h-14 items-center justify-between bg-transparent"
        >
          <div className="navigator flex text-sm text-[#909092] gap-4 md:gap-6 justify-center items-center font-medium">
            <Link href={"/"} className="hover:text-foreground light:hover:text-black transition-colors">Home</Link>
            <Link href={"/work"} className="hover:text-foreground light:hover:text-black transition-colors">Work</Link>
            <Link href={"/blog"} className="hover:text-foreground light:hover:text-black transition-colors">Blog</Link>
            <Link href={"/resume"} className="hover:text-foreground light:hover:text-black transition-colors">Resume</Link>
            <Link href={"/project"} className="hover:text-foreground light:hover:text-black transition-colors">Projects</Link>
          </div>

          {/* Serach bar */}
          <div className="flex items-center">
            <SerachBar />

            {/* Theme Switcher */}
            <div className="theme-switcher">
              <button
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-full transition-all duration-500 active:scale-90"
              >
                {/* Sun minimize logic */}
                <Sun
                  className={cn(
                    "absolute transition-all duration-500 text-slate-50/70 light:text-zinc-700 size-5",
                    mounted && currentTheme === "light"
                      ? "rotate-180 scale-0 opacity-0"
                      : "rotate-0 scale-100 opacity-100"
                  )}
                />

                {/* Moon minimize logic */}
                <Moon
                  className={cn(
                    "absolute transition-all duration-500 size-5 text-slate-50/70 light:text-zinc-700",
                    !mounted || currentTheme === "dark"
                      ? "rotate-180 scale-0 opacity-0"
                      : "-rotate-0 scale-100 opacity-100"
                  )}
                />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </nav>
  );
};
