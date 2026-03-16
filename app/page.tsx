"use client"
import { useState } from "react"

const SEAFOAM = "#a8c5b8"
const CORAL = "#c47a5a"
const BEIGE = "#f5f0e8"
const BEIGE_DARK = "#e8e0d0"
const GREEN_LIGHT = "#e8f4ee"
const SEAFOAM_DARK = "#6fa898"

function Navbar() {
  return (
    <nav style={{ background: BEIGE, borderBottom: `1px solid ${BEIGE_DARK}` }}
      className="fixed top-0 w-full z-50">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span style={{ fontSize: "1.5rem" }}>🐴</span>
          <span className="font-bold text-xl" style={{ color: "#2d2d2d", letterSpacing: "-0.02em", fontFamily: "Georgia, serif" }}>Stride</span>
        </div>
        <a href="https://stride-barnapp-27b9eedbe3b0.herokuapp.com/register"
          style={{ background: CORAL, color: "white" }}
          className="px-5 py-2 rounded-full text-sm font-semibold font-sans hover:opacity-90 transition-opacity">
          Get early access
        </a>
      </div>
    </nav>
  )
}

function Hero() {
  return (
    <section style={{ background: BEIGE }} className="min-h-screen flex items-center pt-16">
      <div className="max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div style={{ background: GREEN_LIGHT, color: SEAFOAM_DARK, display: "inline-block" }}
            className="text-xs font-sans font-semibold px-3 py-1 rounded-full mb-5 tracking-wide uppercase">
            Now in early access
          </div>
          <h1 className="text-5xl sm:text-6xl font-bold leading-tight mb-5"
            style={{ fontFamily: "Georgia, serif", color: "#1a1a1a", letterSpacing: "-0.02em" }}>
            Ride more.<br />
            <span style={{ color: SEAFOAM_DARK }}>Manage less.</span>
          </h1>
          <p className="text-lg text-slate-600 font-sans leading-relaxed mb-8 max-w-md">
            Stride is the barn management app built by riders, for riders. Schedules, horse profiles, trainer notes, and messaging — all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="https://stride-barnapp-27b9eedbe3b0.herokuapp.com/register"
              style={{ background: CORAL, color: "white" }}
              className="px-7 py-3.5 rounded-full font-sans font-semibold text-center hover:opacity-90 transition-opacity shadow-md">
              Start for free →
            </a>
            <a href="#features"
              style={{ background: "white", color: "#2d2d2d", border: `1.5px solid ${BEIGE_DARK}` }}
              className="px-7 py-3.5 rounded-full font-sans font-medium text-center hover:bg-beige transition-colors">
              See how it works
            </a>
          </div>
        </div>
        {/* Hero image */}
        <div className="relative">
          <div style={{ background: SEAFOAM, borderRadius: "2rem" }} className="aspect-square overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1553284965-83fd3e82fa5a?w=800&q=80&fit=crop"
              alt="Horse jumping"
              className="w-full h-full object-cover mix-blend-multiply opacity-90"
            />
          </div>
          {/* Floating card */}
          <div style={{ background: "white", borderRadius: "1rem", boxShadow: "0 8px 30px rgba(0,0,0,0.12)" }}
            className="absolute -bottom-4 -left-4 p-4 max-w-[180px]">
            <div className="text-2xl mb-1">🐴</div>
            <p className="font-sans font-semibold text-slate-800 text-sm">Air Brush Z</p>
            <p className="font-sans text-xs text-slate-400">"Zee" · Zangersheide</p>
            <div style={{ background: GREEN_LIGHT, color: SEAFOAM_DARK }}
              className="mt-2 text-xs font-sans font-medium px-2 py-0.5 rounded-full inline-block">
              Next ride: 8am ✓
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Features() {
  const features = [
    {
      emoji: "📅",
      title: "Your barn's schedule",
      body: "Rides, shows, chores, feeding times — all in one place. Know exactly who's riding what horse and when.",
      bg: GREEN_LIGHT,
    },
    {
      emoji: "🐴",
      title: "Every horse, every detail",
      body: "Supplements, blanket charts, vet checks, ride frequency. Role-based access so parents see names, trainers see everything.",
      bg: "#fef3ee",
    },
    {
      emoji: "📝",
      title: "Private lesson notes",
      body: "After each lesson, trainers add videos and notes that only that rider sees. Your feedback, for your eyes only.",
      bg: "#eef3fe",
    },
    {
      emoji: "💬",
      title: "Barn messaging",
      body: "Message your trainer, your barn manager, or your whole barn. No more lost texts in group chats.",
      bg: GREEN_LIGHT,
    },
    {
      emoji: "🎀",
      title: "Show day hub",
      body: "Search shows, find your ring, see the live schedule, and sign up for your class — all without printing a single sheet.",
      bg: "#fef8ee",
    },
    {
      emoji: "📸",
      title: "Ride feed",
      body: "Share ride videos and photos with your barn. Like, comment, follow other riders. TikTok energy, horse world only.",
      bg: "#f3eefe",
    },
  ]

  return (
    <section id="features" style={{ background: "white" }} className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-bold mb-3" style={{ fontFamily: "Georgia, serif", color: "#1a1a1a", letterSpacing: "-0.02em" }}>
            Everything your barn needs
          </h2>
          <p className="text-slate-500 font-sans text-lg max-w-lg mx-auto">Built around how barns actually work — not how software companies think they do.</p>
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {features.map(f => (
            <div key={f.title} style={{ background: f.bg, borderRadius: "1.25rem" }} className="p-6">
              <div className="text-3xl mb-3">{f.emoji}</div>
              <h3 className="font-sans font-semibold text-slate-800 mb-2">{f.title}</h3>
              <p className="font-sans text-sm text-slate-500 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function HorseShowcase() {
  return (
    <section style={{ background: BEIGE }} className="py-24">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-3">
            <div style={{ borderRadius: "1.25rem", overflow: "hidden" }} className="aspect-square shadow-md">
              <img src="https://images.unsplash.com/photo-1534773728080-33d31da27ae5?w=400&q=80&fit=crop" alt="Horse" className="w-full h-full object-cover" />
            </div>
            <div style={{ borderRadius: "1.25rem", overflow: "hidden" }} className="aspect-square shadow-md mt-6">
              <img src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=400&q=80&fit=crop" alt="Rider" className="w-full h-full object-cover" />
            </div>
            <div style={{ borderRadius: "1.25rem", overflow: "hidden" }} className="aspect-square shadow-md">
              <img src="https://images.unsplash.com/photo-1449044792169-d0a1a39c4be2?w=400&q=80&fit=crop" alt="Barn" className="w-full h-full object-cover" />
            </div>
            <div style={{ borderRadius: "1.25rem", overflow: "hidden" }} className="aspect-square shadow-md mt-6">
              <img src="https://images.unsplash.com/photo-1508872249745-58e7cec1c36a?w=400&q=80&fit=crop" alt="Show" className="w-full h-full object-cover" />
            </div>
          </div>
          <div>
            <span className="text-xs font-sans font-semibold tracking-wide uppercase" style={{ color: CORAL }}>Built by a rider</span>
            <h2 className="text-4xl font-bold mt-3 mb-5 leading-tight" style={{ fontFamily: "Georgia, serif", color: "#1a1a1a", letterSpacing: "-0.02em" }}>
              Designed from<br />the saddle up
            </h2>
            <p className="font-sans text-slate-600 leading-relaxed mb-4">
              Stride was built because nothing else actually worked for how barns run. Too complicated. Too generic. Not made by anyone who's ever mucked a stall or walked a course.
            </p>
            <p className="font-sans text-slate-600 leading-relaxed mb-8">
              This is the app we always wanted. Now it's real.
            </p>
            <a href="https://stride-barnapp-27b9eedbe3b0.herokuapp.com/register"
              style={{ background: SEAFOAM_DARK, color: "white" }}
              className="inline-block px-7 py-3.5 rounded-full font-sans font-semibold hover:opacity-90 transition-opacity">
              Join Windamawr's barn →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function WaitlistSection() {
  const [email, setEmail] = useState("")
  const [barnName, setBarnName] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    // For now just redirect to register
    window.location.href = `https://stride-barnapp-27b9eedbe3b0.herokuapp.com/register`
  }

  return (
    <section style={{ background: CORAL }} className="py-24">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-white mb-3" style={{ fontFamily: "Georgia, serif", letterSpacing: "-0.02em" }}>
          Your barn is waiting.
        </h2>
        <p className="text-white/80 font-sans text-lg mb-10">
          Stride is free to try. Set up your barn in under 5 minutes.
        </p>
        <a href="https://stride-barnapp-27b9eedbe3b0.herokuapp.com/register"
          style={{ background: "white", color: CORAL }}
          className="inline-block px-10 py-4 rounded-full font-sans font-bold text-lg hover:opacity-90 transition-opacity shadow-lg">
          Create your barn →
        </a>
        <p className="text-white/60 font-sans text-sm mt-5">Free to start. No credit card needed.</p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ background: "#1a1a1a" }} className="py-10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span>🐴</span>
          <span className="font-bold text-white" style={{ fontFamily: "Georgia, serif" }}>Stride</span>
          <span className="text-white/40 font-sans text-sm ml-2">Horse life made easy.</span>
        </div>
        <p className="text-white/40 font-sans text-sm">© {new Date().getFullYear()} Stride</p>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <HorseShowcase />
      <WaitlistSection />
      <Footer />
    </>
  )
}
