"use client"

import { useEffect, useRef } from "react"
import { Button } from "./ui/button"
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react"
import dynamic from "next/dynamic"

const ThreeBackground = dynamic(() => import("./three-background"), { ssr: false })

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        if (heroRef.current) {
          gsap.fromTo(
            ".hero-title",
            { opacity: 0, y: 100, scale: 0.8 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 1.2,
              ease: "power4.out",
              delay: 0.3,
            },
          )

          gsap.fromTo(
            ".hero-subtitle",
            { opacity: 0, x: -50 },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              ease: "power3.out",
              delay: 0.8,
            },
          )

          gsap.fromTo(
            ".hero-description",
            { opacity: 0, x: 50 },
            {
              opacity: 1,
              x: 0,
              duration: 1,
              ease: "power3.out",
              delay: 1.0,
            },
          )

          gsap.fromTo(
            ".hero-buttons",
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              delay: 1.3,
            },
          )

          gsap.fromTo(
            ".hero-social",
            { opacity: 0, scale: 0 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              stagger: 0.1,
              ease: "back.out(1.7)",
              delay: 1.5,
            },
          )

          gsap.fromTo(
            ".hero-scroll",
            { opacity: 0, y: -20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              ease: "power2.out",
              delay: 1.8,
            },
          )
        }
      })
    }
  }, [])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section id="hero" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <ThreeBackground />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20 py-20">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Main content - larger column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Name with gradient background card */}
            <div className="hero-title">
              <div className="inline-block">
                <div className="glass-card px-8 py-4 rounded-2xl bg-gradient-to-r from-primary/20 via-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-primary/30 shadow-2xl">
                  <h1 className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-primary via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Maroju Ajay
                  </h1>
                </div>
              </div>
            </div>

            {/* Role & Location */}
            <div className="space-y-4">
              <div className="hero-subtitle glass-card inline-block px-6 py-3 rounded-xl bg-card/40 backdrop-blur-lg border border-border/50">
                <p className="text-2xl md:text-4xl font-bold text-foreground">Full Stack Developer</p>
              </div>

              <div className="hero-description glass-card inline-block px-6 py-3 rounded-xl bg-card/30 backdrop-blur-lg border border-border/40 ml-0 md:ml-4">
                <p className="text-lg md:text-xl text-muted-foreground">📍 Hyderabad, India</p>
              </div>
            </div>

            {/* Description */}
            <div className="hero-description glass-card p-6 md:p-8 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl">
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                Specialized in <span className="text-primary font-semibold">MERN Stack</span> with{" "}
                <span className="font-semibold text-foreground">6+ months</span> of hands-on experience building
                scalable web applications, RESTful APIs, microservices, and real-time systems with WebSockets
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="hero-buttons flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => scrollToSection("projects")}
                className="text-lg px-8 py-6 cursor-pointer hover:scale-105 hover:shadow-2xl hover:shadow-primary/50 transition-all duration-300 bg-gradient-to-r from-primary to-purple-600"
              >
                View My Work
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="text-lg px-8 py-6 cursor-pointer hover:scale-105 hover:bg-primary/10 transition-all duration-300"
              >
                Get In Touch
              </Button>
            </div>
          </div>

          {/* Right sidebar - Info cards */}
          <div className="lg:col-span-5 space-y-6">
            {/* Social links card */}
            <div className="glass-card p-6 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 shadow-xl">
              <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Connect</h3>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://github.com/marojuajay"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social glass-card p-3 rounded-xl bg-primary/10 hover:bg-primary/20 backdrop-blur-sm border border-primary/30 cursor-pointer hover:scale-110 transition-all duration-300"
                >
                  <Github className="w-6 h-6 text-primary" />
                </a>
                <a
                  href="https://linkedin.com/in/maroju-ajay"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-social glass-card p-3 rounded-xl bg-primary/10 hover:bg-primary/20 backdrop-blur-sm border border-primary/30 cursor-pointer hover:scale-110 transition-all duration-300"
                >
                  <Linkedin className="w-6 h-6 text-primary" />
                </a>
                <a
                  href="mailto:marojuajay111@gmail.com"
                  className="hero-social glass-card p-3 rounded-xl bg-primary/10 hover:bg-primary/20 backdrop-blur-sm border border-primary/30 cursor-pointer hover:scale-110 transition-all duration-300"
                >
                  <Mail className="w-6 h-6 text-primary" />
                </a>
              </div>
            </div>

            {/* Quick stats grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="hero-social glass-card p-6 rounded-xl bg-gradient-to-br from-primary/20 to-purple-500/20 backdrop-blur-lg border border-primary/30 hover:scale-105 transition-transform duration-300">
                <p className="text-3xl font-bold text-primary mb-1">6+</p>
                <p className="text-sm text-muted-foreground">Months Experience</p>
              </div>
              <div className="hero-social glass-card p-6 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-lg border border-purple-400/30 hover:scale-105 transition-transform duration-300">
                <p className="text-3xl font-bold text-purple-400 mb-1">5+</p>
                <p className="text-sm text-muted-foreground">Projects Built</p>
              </div>
            </div>

            {/* Tech stack highlight */}
            <div className="hero-social glass-card p-6 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 shadow-xl">
              <h3 className="text-sm font-semibold text-muted-foreground mb-4 uppercase tracking-wider">Core Stack</h3>
              <div className="flex flex-wrap gap-2">
                {["MongoDB", "Express.js", "React.js", "Node.js"].map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-sm rounded-lg bg-primary/10 text-primary border border-primary/20 font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="hero-scroll absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => scrollToSection("about")}
        >
          <p className="text-sm text-muted-foreground">Scroll to explore</p>
          <ArrowDown className="w-5 h-5 text-primary animate-bounce" />
        </div>
      </div>
    </section>
  )
}
