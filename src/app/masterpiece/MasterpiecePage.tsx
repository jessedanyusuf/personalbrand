"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { m } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { email, links } from "@/lib/site";
import { cn } from "@/lib/utils";
import { EditorialShell } from "@/components/editorial/EditorialShell";
import { Nav } from "@/components/editorial/Nav";
import { Reveal } from "@/components/editorial/Reveal";
import { Float } from "@/components/editorial/Float";
import { Countdown } from "@/components/editorial/Countdown";
import { Newsletter } from "@/components/editorial/Newsletter";
import { Footer } from "@/components/editorial/Footer";

// Release day, midnight in Abuja (West Africa Time)
const RELEASE = "2027-01-31T00:00:00+01:00";
const RELEASE_LABEL = "31 January 2027";

// Patron campaign, in naira
const RAISED = 1_100_000;
const GOAL = 7_300_000;

const ease = [0.22, 1, 0.36, 1] as const;

/** Opens the visitor's email app, addressed to Jesse, with the subject filled in. */
const mailTo = (subject: string) => `mailto:${email}?subject=${encodeURIComponent(subject)}`;

const isExternal = (href: string) => /^https?:/.test(href);

/** Arrow that matches the link: up-right for other sites, right for this one. */
const Arrow = ({ href }: { href: string }) =>
  isExternal(href) ? (
    <ArrowUpRight className="w-4 h-4 shrink-0 transition-transform duration-500 group-hover:translate-x-0.5" strokeWidth={1.75} aria-hidden />
  ) : (
    <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-500 group-hover:translate-x-1" strokeWidth={1.75} aria-hidden />
  );

/** Link that opens other sites in a new tab and keeps on-page anchors in place. */
function Go({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  return (
    <a href={href} className={className} {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

const sections = [
  { label: "The Book", href: "#book" },
  { label: "The Podcast", href: "#podcast" },
  { label: "Masterclass", href: "#masterclass" },
  { label: "LIVE", href: "#live" },
  { label: "The Author", href: "#author" },
  { label: "Become a Patron", href: "#patron" },
];

export function MasterpiecePage() {
  return (
    <EditorialShell>
      <Nav />
      <Hero />
      <Heart />
      <TheBook />
      <Vision />
      <Expressions />
      <Author />
      <Patron />
      <Newsletter />
      <Footer />
    </EditorialShell>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  return (
    <section className="relative">
      <div className="container-x relative pt-28 md:pt-44 pb-10 md:pb-20 flex flex-col lg:block">
        {/* The cover floats at the top right, like the portrait on the other inner pages */}
        <m.div
          className="order-2 w-[56%] sm:w-[44%] ml-auto mt-10 lg:order-none lg:absolute lg:right-16 lg:top-32 lg:w-[24vw] lg:max-w-[380px] lg:ml-0 lg:mt-0"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
        >
          <Float amount={50}>
            <div className="relative">
              <div className="absolute -inset-8 rounded-full bg-white/[0.07] blur-3xl" aria-hidden />
              <Image
                src="/images/masterpiece-book.webp"
                alt="Masterpiece: The Art of Finding Your Story in God's Story, a book by Jesse Dan-Yusuf"
                width={602}
                height={960}
                priority
                sizes="(min-width: 1024px) 24vw, 56vw"
                className="relative w-full h-auto rounded-[3px]"
              />
            </div>
          </Float>
        </m.div>

        <m.h1
          className="order-1 display-hero relative z-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.15 }}
        >
          Master<span className="accent">piece</span>
        </m.h1>

        <m.div
          className="order-3 relative z-10 mt-10 md:mt-20 lg:max-w-[56%]"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.45 }}
        >
          <p className="text-xl sm:text-2xl md:text-3xl leading-[1.15] tracking-[-0.035em] max-w-xl">
            Your life is part of a <span className="accent">much greater story.</span>
          </p>
          <p className="body max-w-lg mt-6 md:mt-8">
            Discover who you are, why you&apos;re here, and what it means to find your story in God&apos;s story. A book by Jesse Dan-Yusuf, coming{" "}
            {RELEASE_LABEL}.
          </p>
          <div className="mt-8 md:mt-10 flex flex-wrap items-center gap-3">
            <a href="#preorder" className="pill pill-solid !h-12 !px-6 group">
              Preorder the book <Arrow href="#preorder" />
            </a>
            <a href="#patron" className="pill !h-12 !px-6 group">
              Become a patron <Arrow href="#patron" />
            </a>
          </div>

          {/* The brief's page menu, kept as a row of jump links under the hero */}
          <nav aria-label="On this page" className="mt-12 md:mt-16">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {sections.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="micro hover:!text-[color:var(--paper)] transition-colors">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </m.div>
      </div>
    </section>
  );
}

/* ───────────────────────── The questions ───────────────────────── */

const questions = ["Who am I?", "Why am I here?", "What am I supposed to do with my life?"];

function Heart() {
  return (
    <section className="container-x pt-20 md:pt-40 pb-20 md:pb-36 text-center">
      <div className="space-y-2 md:space-y-3">
        {questions.map((q, i) => (
          <Reveal key={q} delay={0.1 * i}>
            <h2 className="display-xl max-w-[16ch] mx-auto">{q}</h2>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="lede max-w-xl mx-auto mt-12 md:mt-16">
          I&apos;ve spent much of my life wrestling with these questions. Perhaps you have too. Somewhere between our childhood dreams and the realities of
          adulthood, we find ourselves wondering what it all means.
        </p>
      </Reveal>
      <Reveal delay={0.15}>
        <p className="statement max-w-[22ch] mx-auto mt-16 md:mt-24">
          What if the answers we&apos;re looking for are found in <span className="accent">a story that began long before ours?</span>
        </p>
      </Reveal>
    </section>
  );
}

/* ───────────────────────── The book ───────────────────────── */

const wrestles = [
  "Who am I apart from what I do and what I've achieved?",
  "How do I discover my purpose and calling?",
  "What does God do with my failures, disappointments, and broken dreams?",
  "How do I make sense of my work, gifts, and desires in light of the gospel?",
  "What does it mean to live a life that matters?",
];

const formats = [
  { name: "Ebook", price: "₦10,000", note: "Preorders open", href: links.masterpieceEbook, cta: "Preorder the ebook", live: true },
  { name: "Paperback", price: "₦15,000", note: "Preorders opening soon", href: "#newsletter", cta: "Get notified", live: false },
  { name: "Hardback", price: "₦25,000", note: "Preorders opening soon", href: "#newsletter", cta: "Get notified", live: false },
];

function TheBook() {
  return (
    <section id="book" className="container-x pb-20 md:pb-36 scroll-mt-24">
      <div className="grid grid-cols-12 gap-x-6 gap-y-14">
        <Reveal className="col-span-12 md:col-span-5 lg:col-span-4 lg:col-start-2 md:sticky md:top-28 self-start">
          <Float amount={60}>
            <div className="relative mx-auto w-[64%] max-w-[340px] md:w-full md:max-w-[400px]">
              <div className="absolute -inset-8 rounded-full bg-white/[0.07] blur-3xl" aria-hidden />
              <Image
                src="/images/masterpiece-book.webp"
                alt=""
                width={602}
                height={960}
                sizes="(min-width: 768px) 400px, 64vw"
                className="relative w-full h-auto rounded-[3px] transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-rotate-2 hover:scale-[1.02]"
              />
            </div>
          </Float>
        </Reveal>

        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Reveal>
            <h2 className="display-xl">Masterpiece</h2>
            <p className="display-md mt-4 md:mt-6 max-w-[20ch]">
              The Art of Finding Your Story in <span className="accent">God&apos;s Story.</span>
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="body space-y-4 max-w-lg mt-8 md:mt-10">
              <p>
                Masterpiece is a deeply personal exploration of grace, identity, meaning, purpose and calling, rooted in the timeless truth of Ephesians
                2:8&ndash;10.
              </p>
              <p>
                Through Scripture, stories and reflections from my own journey, I invite you to discover the beauty of who God is, who you are in Christ,
                and the life he has called you to live.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-12 md:mt-16">
            <p className="label">Along the way, we&apos;ll wrestle with:</p>
            <ul className="mt-4 border-b border-white/10">
              {wrestles.map((w, i) => (
                <li key={w} className="border-t border-white/10 py-4 md:py-5 flex gap-4 text-lg md:text-xl leading-[1.3] font-medium tracking-[-0.03em]">
                  <span className="num-sm text-[color:var(--paper-40)] shrink-0">({String(i + 1).padStart(2, "0")})</span>
                  {w}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* Formats and prices */}
          <div id="preorder" className="mt-14 md:mt-20 scroll-mt-28">
            <Reveal>
              <h3 className="display-md">
                Preorder <span className="accent">the book.</span>
              </h3>
            </Reveal>
            <div className="mt-8 grid sm:grid-cols-3 gap-3">
              {formats.map((f, i) => (
                <Reveal key={f.name} delay={0.06 * i} className="h-full">
                  <div
                    className={cn(
                      "h-full rounded-md p-5 md:p-6 flex flex-col",
                      f.live ? "bg-[color:var(--paper)] text-[color:var(--ink)]" : "bg-[color:var(--ink-2)] border border-white/[0.06]",
                    )}
                  >
                    <p className={cn("label", f.live && "!text-[color:var(--ink)]")}>{f.name}</p>
                    <p className="text-[clamp(1.9rem,2.6vw,2.4rem)] leading-none mt-4 font-medium tracking-[-0.05em]">{f.price}</p>
                    <p className={cn("micro mt-2", f.live && "!text-black/60")}>{f.note}</p>
                    <Go
                      href={f.href}
                      className={cn(
                        "group mt-8 inline-flex items-center gap-2 text-[14px] font-medium border-b pb-0.5 self-start transition-colors",
                        f.live ? "border-black/40 hover:border-black" : "border-white/40 hover:border-white",
                      )}
                    >
                      {f.cta} <Arrow href={f.href} />
                    </Go>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="mt-12 md:mt-16">
            <p className="lede mb-6">Coming {RELEASE_LABEL}.</p>
            <Countdown to={RELEASE} label={`Masterpiece comes out on ${RELEASE_LABEL}`} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── The vision ───────────────────────── */

function Vision() {
  return (
    <section className="container-x py-20 md:py-36">
      <Reveal>
        <h2 className="statement text-center max-w-[22ch] mx-auto">
          Helping you discover you&apos;re God&apos;s masterpiece <span className="accent">before you try to become one.</span>
        </h2>
      </Reveal>

      {/* Ephesians 2:10 as a spread, like the homepage */}
      <div className="grid grid-cols-12 gap-x-6 gap-y-8 mt-20 md:mt-32 items-start">
        <Reveal className="col-span-12 md:col-span-3">
          <p className="micro">Ephesians 2:10 NLT</p>
        </Reveal>
        <Reveal className="col-span-12 md:col-span-6" delay={0.1}>
          <blockquote className="display-md text-center md:text-left">
            &ldquo;For we are God&rsquo;s <span className="accent">masterpiece.</span> He has created us anew in Christ Jesus, so we can do the good things
            he planned for us long ago.&rdquo;
          </blockquote>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── Four expressions ───────────────────────── */

interface Expression {
  id: string;
  title: ReactNode;
  text: string;
  image?: string;
  position?: string;
  href?: string;
  cta: string;
  drift: number;
}

const expressions: Expression[] = [
  {
    id: "the-book",
    title: (
      <>
        The <span className="accent">Book</span>
      </>
    ),
    text: "A journey of rediscovering grace, identity and purpose.",
    href: "#preorder",
    cta: "Preorder the book",
    drift: 24,
  },
  {
    id: "podcast",
    title: (
      <>
        The <span className="accent">Podcast</span>
      </>
    ),
    text: "Ten episodes exploring life's deepest questions.",
    image: "/images/masterpiece-podcast.jpg",
    position: "50% 25%",
    href: links.masterpiecePodcast,
    cta: "Listen",
    drift: 56,
  },
  {
    id: "masterclass",
    title: (
      <>
        The <span className="accent">Masterclass</span>
      </>
    ),
    text: "A six-part guided learning experience to explore and live out your calling.",
    image: "/images/masterpiece-teaching.jpg",
    position: "50% 30%",
    cta: "Coming soon",
    drift: 32,
  },
  {
    id: "live",
    title: (
      <>
        The <span className="accent">LIVE</span> Experience
      </>
    ),
    text: "A gathering for meaningful conversations, reflection and discovery.",
    image: "/images/jesse-preaching.jpg",
    position: "50% 35%",
    cta: "Coming soon",
    drift: 48,
  },
];

function Expressions() {
  return (
    <section className="container-x pb-20 md:pb-36">
      <Reveal>
        <h2 className="display-xl max-w-[14ch]">
          One message. <span className="accent">Four expressions.</span>
        </h2>
      </Reveal>

      <div className="mt-12 md:mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-5 gap-y-14">
        {expressions.map((x, i) => {
          const card = (
            <>
              <div className="photo aspect-[4/5]">
                {x.image ? (
                  <Image
                    src={x.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 90vw"
                    className="grayscale transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    style={{ objectPosition: x.position }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Image
                      src="/images/masterpiece-book.webp"
                      alt=""
                      width={602}
                      height={960}
                      sizes="12vw"
                      className="w-[46%] h-auto rounded-[2px] transition-transform duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                )}
              </div>
              <h3 className="display-md mt-6">{x.title}</h3>
              <p className="body mt-3 max-w-[30ch]">{x.text}</p>
              {x.href ? (
                <span className="arrow-link mt-5">
                  {x.cta} <Arrow href={x.href} />
                </span>
              ) : (
                <p className="micro mt-5">{x.cta}</p>
              )}
            </>
          );
          return (
            <Reveal key={x.id} delay={0.07 * i}>
              <Float amount={x.drift}>
                <article id={x.id} className="scroll-mt-28">
                  {x.href ? (
                    <Go href={x.href} className="group block">
                      {card}
                    </Go>
                  ) : (
                    card
                  )}
                </article>
              </Float>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

/* ───────────────────────── The author ───────────────────────── */

function Author() {
  return (
    <section id="author" className="container-x pb-20 md:pb-36 scroll-mt-24">
      <div className="grid grid-cols-12 gap-x-6 gap-y-12 items-center">
        <Reveal className="col-span-10 sm:col-span-7 md:col-span-5">
          <Float amount={36}>
            <div className="photo aspect-[4/5]">
              <Image
                src="/images/jesse-side-profile.jpg"
                alt="Jesse Dan-Yusuf"
                fill
                sizes="(min-width: 768px) 40vw, 80vw"
                className="grayscale"
                style={{ objectPosition: "50% 20%" }}
              />
            </div>
          </Float>
        </Reveal>
        <div className="col-span-12 md:col-span-6 md:col-start-7">
          <Reveal>
            <h2 className="display-xl">
              Jesse <span className="accent">Dan-Yusuf</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="body space-y-4 max-w-md mt-6 md:mt-8">
              <p>
                I&apos;m a pastor, creator, entrepreneur and author. I serve as Lead Pastor of One City Church, lead the creative studio Fyreworks, and
                I&apos;m married to Eva. Together we&apos;re raising AvaGrace and Eden.
              </p>
              <p>
                I&apos;ve spent much of my life wrestling with the questions in this book. Masterpiece is the book I wish someone had handed me when I first
                began asking them.
              </p>
            </div>
            <Link href="/about" className="arrow-link mt-10 group">
              Read my story <Arrow href="/about" />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Become a patron ───────────────────────── */

// Patron gifts go straight to Jesse's account by bank transfer
const bank = { name: "GTBank", number: "0165377864", holder: "Jesse Nenrot Dan-Yusuf" };

/** Bank transfer details, with a button that copies the account number. */
function BankDetails() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(bank.number);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the number is on screen to copy by hand */
    }
  };
  return (
    <div className="mt-10">
      <p className="label">Become a patron by bank transfer</p>
      <dl className="mt-4 border-b border-white/10">
        <div className="flex items-baseline justify-between gap-4 border-t border-white/10 py-3">
          <dt className="micro">Bank</dt>
          <dd className="text-base md:text-lg font-medium tracking-[-0.03em]">{bank.name}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-white/10 py-3">
          <dt className="micro">Account number</dt>
          <dd className="flex items-center gap-3">
            <span className="text-base md:text-lg font-medium tracking-[-0.01em] tabular-nums">{bank.number}</span>
            <button type="button" onClick={copy} className="pill !h-8 !px-3 !text-[12px]" aria-label="Copy the account number">
              {copied ? "Copied" : "Copy"}
            </button>
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-white/10 py-3">
          <dt className="micro">Account name</dt>
          <dd className="text-base md:text-lg font-medium tracking-[-0.03em] text-right">{bank.holder}</dd>
        </div>
      </dl>
      <span role="status" className="sr-only">
        {copied ? "Account number copied" : ""}
      </span>
      <a href={mailTo("I've become a Masterpiece patron")} className="arrow-link mt-8 group">
        Let me know you&apos;ve given <Arrow href="#patron" />
      </a>
    </div>
  );
}

const naira = (n: number) => `₦${n >= 1_000_000 ? `${+(n / 1_000_000).toFixed(1)}m` : n.toLocaleString("en-NG")}`;

function Patron() {
  const pct = Math.min(100, Math.round((RAISED / GOAL) * 100));
  return (
    <section id="patron" className="pt-4 scroll-mt-24">
      <div className="container-x">
        <div className="rounded-md bg-[color:var(--ink-2)] border border-white/[0.06] px-6 py-16 sm:px-10 md:px-16 md:py-28">
          <div className="grid grid-cols-12 gap-x-6 gap-y-14 items-end">
            <div className="col-span-12 lg:col-span-6">
              <Reveal>
                <h2 className="display-xl max-w-[12ch]">
                  Help me tell <span className="accent">this story.</span>
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <div className="lede space-y-5 max-w-xl mt-8 md:mt-10">
                  <p>
                    This book carries some of the deepest questions I&apos;ve wrestled with since early in my life. And I want to get this message into the
                    hands of as many people as possible.
                  </p>
                  <p>I&apos;d love for you to be part of making that happen.</p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.15} className="col-span-12 lg:col-span-5 lg:col-start-8">
              <p className="text-[clamp(3.75rem,8vw,7rem)] leading-[0.85] font-medium tracking-[-0.06em]">{naira(RAISED)}</p>
              <p className="lede mt-4">raised of a {naira(GOAL)} goal</p>
              <div
                className="mt-8 h-[3px] w-full bg-white/10 rounded-full overflow-hidden"
                role="progressbar"
                aria-label="Raised towards the patron goal"
                aria-valuemin={0}
                aria-valuemax={GOAL}
                aria-valuenow={RAISED}
                aria-valuetext={`${naira(RAISED)} of ${naira(GOAL)}`}
              >
                <m.div
                  className="h-full bg-[color:var(--paper)]"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, delay: 0.3, ease }}
                />
              </div>
              <BankDetails />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
