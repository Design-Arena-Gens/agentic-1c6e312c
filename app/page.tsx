"use client";

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { motion } from 'framer-motion'

const HeroCanvas = dynamic(() => import('@/components/HeroCanvas'), { ssr: false })

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid opacity-40" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_top,rgba(124,77,255,0.35),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(0,229,255,0.25),transparent_60%)]" />
      {/* 3D background */}
      <div className="absolute inset-0 -z-30">
        <HeroCanvas />
      </div>

      {/* Nav */}
      <header className="relative z-10">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="text-lg font-semibold tracking-wide">Designer</span>
          <div className="flex items-center gap-6 text-sm">
            <a href="#work" className="hover:opacity-80">Work</a>
            <a href="#about" className="hover:opacity-80">About</a>
            <a href="#contact" className="hover:opacity-80">Contact</a>
            <Link href="#contact" className="rounded-full bg-white/10 px-4 py-2 backdrop-blur transition hover:bg-white/20">Let?s talk</Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto flex min-h-[80vh] max-w-6xl flex-col items-start justify-center px-6 py-16">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl"
        >
          Graphic designer crafting bold, immersive visuals.
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-6 max-w-2xl text-lg text-white/80"
        >
          Branding, illustration, motion and 3D ? designed for impact and clarity.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a href="#work" className="rounded-full bg-brand px-6 py-3 font-medium text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset,0_10px_30px_-10px_rgba(124,77,255,0.6)] transition hover:brightness-110">View work</a>
          <a href="#contact" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white/90 transition hover:bg-white/10">Get in touch</a>
        </motion.div>
      </section>

      {/* Work Grid */}
      <section id="work" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-semibold md:text-4xl">Selected work</h2>
        <p className="mt-2 max-w-2xl text-white/70">A mix of brand systems, editorial layouts, posters, and motion stills.</p>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p.title} className="group relative overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
              <div className="aspect-[4/3] overflow-hidden">
                <div
                  className="h-full w-full bg-gradient-to-br from-brand/50 via-transparent to-brand-accent/50 transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${p.image})`, backgroundSize: 'cover', backgroundPosition: 'center', filter: 'saturate(1.2) contrast(1.05)' }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <h3 className="text-lg font-semibold">{p.title}</h3>
                <p className="text-sm text-white/70">{p.tags}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 mx-auto max-w-6xl px-6 py-24">
        <div className="grid items-start gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">About</h2>
            <p className="mt-4 text-white/80">
              I?m a graphic designer with a focus on vivid visual systems and expressive
              composition. I combine brand strategy with motion and 3D to create strong
              narratives across mediums.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-3 text-sm text-white/70 md:grid-cols-3">
            {['Branding', 'Editorial', 'Illustration', 'Motion', '3D', 'Web'].map((s) => (
              <li key={s} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-center">{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
          <h3 className="text-2xl font-semibold">Let?s collaborate</h3>
          <p className="mx-auto mt-2 max-w-xl text-white/70">Available for freelance and commissions. Tell me about your project.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <a href="mailto:hello@example.com" className="rounded-full bg-brand px-6 py-3 font-medium text-white hover:brightness-110">Email me</a>
            <a href="#work" className="rounded-full border border-white/20 px-6 py-3 font-medium text-white/90 hover:bg-white/10">See projects</a>
          </div>
        </div>
        <footer className="mt-10 flex items-center justify-between text-xs text-white/60">
          <span>? {new Date().getFullYear()} Designer</span>
          <a href="https://vercel.com" target="_blank" rel="noreferrer" className="hover:text-white/80">Deployed on Vercel</a>
        </footer>
      </section>
    </main>
  )
}

const projects = [
  { title: 'Monochrome Brand System', tags: 'Branding ? Identity', image: 'https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=1600&auto=format&fit=crop' },
  { title: 'Editorial ? Grids & Rhythm', tags: 'Editorial ? Layout', image: 'https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1600&auto=format&fit=crop' },
  { title: 'Poster Series ? Echo', tags: 'Poster ? Illustration', image: 'https://images.unsplash.com/photo-1540573133985-87b6da6d54a9?q=80&w=1600&auto=format&fit=crop' },
  { title: 'Motion Frames ? Pulse', tags: 'Motion ? 3D', image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=1600&auto=format&fit=crop' },
  { title: 'Type Exploration', tags: 'Typography', image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1600&auto=format&fit=crop' },
  { title: 'Color Choreography', tags: 'Art Direction', image: 'https://images.unsplash.com/photo-1526318472351-c75fcf070305?q=80&w=1600&auto=format&fit=crop' },
]
