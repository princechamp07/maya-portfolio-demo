"use client";
import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Marquee top bar */}
      <div className="overflow-hidden border-b-2 border-foreground bg-foreground py-3 text-background">
        <div className="container-x flex items-center justify-between font-mono text-xs uppercase tracking-widest">
          <span>★ Maya Iyer · Designer · Art Director</span>
          <span className="hidden md:inline">Available May 2026</span>
          <span>Mumbai, IN</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="container-x flex items-center justify-between py-6">
        <a href="#" className="text-2xl font-black tracking-tight">M.I.</a>
        <ul className="hidden gap-8 md:flex">
          {["Work", "About", "Services", "Contact"].map((l) => (
            <li key={l}>
              <a href={`#${l.toLowerCase()}`} className="font-mono text-sm uppercase tracking-widest hover:underline">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="brutal-border brutal-shadow-sm inline-flex items-center gap-2 bg-accent px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
        >
          Hire me
        </a>
      </nav>

      {/* Hero */}
      <section className="container-x py-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="font-mono text-sm uppercase tracking-widest">
            ✦ Independent designer · est. 2018
          </div>
          <h1 className="massive mt-8 font-black">
            I make <em className="font-serif italic text-accent" style={{ WebkitTextStroke: "1px #0a0a0a" }}>weird</em>
            <br />
            things on
            <br />
            <span className="underline decoration-8 underline-offset-[20px]">purpose.</span>
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-16 grid gap-8 md:grid-cols-3"
        >
          <p className="text-xl leading-relaxed md:col-span-2">
            Independent designer & art director based in Mumbai. I help culture
            brands, indie publishers, and weird startups make work that&apos;s
            actually worth looking at. 7+ years, 80+ projects, zero stock photos.
          </p>
          <div className="flex flex-col gap-3 font-mono text-sm">
            <div className="flex justify-between border-b-2 border-foreground py-2">
              <span>Projects</span>
              <span className="font-bold">80+</span>
            </div>
            <div className="flex justify-between border-b-2 border-foreground py-2">
              <span>Years</span>
              <span className="font-bold">7</span>
            </div>
            <div className="flex justify-between border-b-2 border-foreground py-2">
              <span>Awards</span>
              <span className="font-bold">12</span>
            </div>
            <div className="flex justify-between border-b-2 border-foreground py-2">
              <span>Clients</span>
              <span className="font-bold">40+</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Bento Work Grid */}
      <section id="work" className="container-x py-20">
        <div className="mb-10 flex items-end justify-between border-b-2 border-foreground pb-6">
          <h2 className="text-5xl font-black md:text-7xl">Selected Work</h2>
          <span className="font-mono text-sm uppercase tracking-widest">2018 — 2025</span>
        </div>
        <div className="grid auto-rows-[180px] grid-cols-1 gap-5 md:grid-cols-4">
          <BentoCard className="md:col-span-2 md:row-span-2 bg-rose-300" tag="Brand · 2025" title="Helio Coffee" />
          <BentoCard className="md:col-span-2 bg-amber-300" tag="Editorial · 2025" title="Mono Books vol. 04" />
          <BentoCard className="bg-blue-300" tag="Identity" title="Aurora" />
          <BentoCard className="bg-emerald-300" tag="Web" title="Drift" />
          <BentoCard className="md:col-span-2 md:row-span-2 bg-foreground text-background" tag="Art Direction · 2024" title="Pulse Wear SS24" />
          <BentoCard className="md:col-span-2 bg-fuchsia-300" tag="Packaging · 2024" title="Field & Forest Tea Co." />
          <BentoCard className="bg-lime-300" tag="Type" title="Specimen" />
          <BentoCard className="bg-cyan-300" tag="Motion" title="Loop 002" />
        </div>
      </section>

      {/* Process strip */}
      <section className="border-y-2 border-foreground bg-foreground py-12 text-background">
        <div className="container-x">
          <div className="flex flex-wrap items-center gap-x-12 gap-y-4 font-mono text-sm uppercase tracking-widest">
            <span className="text-accent">→ How we&apos;ll work</span>
            <span>01. Brief</span>
            <span>02. Concepts</span>
            <span>03. Refinement</span>
            <span>04. Delivery</span>
            <span>05. Launch party</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="container-x py-24">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <div className="font-mono text-sm uppercase tracking-widest">About</div>
            <h2 className="mt-4 text-5xl font-black md:text-7xl">
              Hi, I&apos;m
              <br />
              <span className="text-accent" style={{ WebkitTextStroke: "1px #0a0a0a" }}>Maya.</span>
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed">
            <p>
              I started designing in 2018 after dropping out of architecture
              school. I&apos;ve worked with brands like Helio, Mono, Aurora,
              and around 80 others I can&apos;t list here.
            </p>
            <p>
              I work independently — no agency, no team. Just me, your project,
              and obsessive attention to the bits that usually get rushed.
            </p>
            <p>
              I take 1 project a month. If you&apos;re interested, I&apos;d
              love to hear from you.
            </p>
            <div className="flex gap-4 pt-4">
              <a href="#" className="brutal-border brutal-shadow-sm inline-flex items-center gap-2 bg-background px-5 py-3 font-mono text-xs uppercase">
                ✦ Instagram
              </a>
              <a href="#" className="brutal-border brutal-shadow-sm inline-flex items-center gap-2 bg-background px-5 py-3 font-mono text-xs uppercase">
                ✦ Twitter
              </a>
              <a href="#" className="brutal-border brutal-shadow-sm inline-flex items-center gap-2 bg-background px-5 py-3 font-mono text-xs uppercase">
                ✦ Are.na
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t-2 border-foreground py-24">
        <div className="container-x text-center">
          <h2 className="massive font-black">
            Let&apos;s
            <br />
            <span className="italic">make</span>
            <br />
            something.
          </h2>
          <a
            href="mailto:hi@mayaiyer.com"
            className="brutal-border brutal-shadow mt-12 inline-flex items-center gap-3 bg-accent px-10 py-5 font-mono text-lg font-bold uppercase tracking-widest transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none"
          >
            <Mail className="h-5 w-5" />
            hi@mayaiyer.com
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t-2 border-foreground bg-foreground py-8 text-background">
        <div className="container-x flex flex-col items-center justify-between gap-4 font-mono text-xs uppercase tracking-widest md:flex-row">
          <span>© 2026 Maya Iyer · Mumbai</span>
          <span className="text-accent">★ Designed & built by Vishal Sharma</span>
          <span>No cookies. No tracking.</span>
        </div>
      </footer>
    </>
  );
}

function BentoCard({
  className = "",
  tag,
  title,
}: {
  className?: string;
  tag: string;
  title: string;
}) {
  return (
    <motion.a
      href="#"
      whileHover={{ y: -4 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`brutal-border brutal-shadow-sm group relative flex flex-col justify-between p-6 transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none ${className}`}
    >
      <div className="font-mono text-xs uppercase tracking-widest opacity-70">{tag}</div>
      <div className="flex items-end justify-between">
        <h3 className="text-2xl font-black md:text-3xl">{title}</h3>
        <ArrowUpRight className="h-6 w-6 transition-transform group-hover:rotate-45" />
      </div>
    </motion.a>
  );
}
