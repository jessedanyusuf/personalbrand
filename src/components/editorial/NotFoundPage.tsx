"use client";

import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EditorialShell } from "./EditorialShell";
import { Nav } from "./Nav";

const ease = [0.22, 1, 0.36, 1] as const;

const ways = [
  { label: "Take me home", href: "/", solid: true },
  { label: "Masterpiece", href: "/masterpiece" },
  { label: "About Me", href: "/about" },
];

/** 404: a page that isn't part of the story, and a way back into it. */
export function NotFoundPage() {
  return (
    <EditorialShell>
      <Nav />
      <section className="container-x min-h-[100svh] flex flex-col justify-center pt-28 pb-16 md:pt-36 md:pb-24 text-center">
        <m.h1
          className="display-giant"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.1 }}
          aria-label="404"
        >
          4<span className="accent">0</span>4
        </m.h1>

        <m.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease, delay: 0.35 }}>
          <h2 className="display-lg mt-10 md:mt-14 max-w-[18ch] mx-auto">
            This page isn&apos;t part of <span className="accent">the story.</span>
          </h2>
          <p className="lede mt-5 md:mt-6">But you are. Let&apos;s get you back to it.</p>

          <div className="mt-10 md:mt-12 flex flex-wrap justify-center gap-3">
            {ways.map((w) => (
              <Link key={w.href} href={w.href} className={`pill ${w.solid ? "pill-solid" : ""} !h-12 !px-6 group`}>
                {w.label}
                <ArrowRight className="w-4 h-4 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
              </Link>
            ))}
          </div>
        </m.div>
      </section>
    </EditorialShell>
  );
}
