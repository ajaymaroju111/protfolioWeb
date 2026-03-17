"use client"

import { useEffect, useRef } from "react"
import SectionWrapper from "./section-wrapper"
import { Code2, Database, Layers, Zap } from "lucide-react"
import Image from "next/image"

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          gsap.registerPlugin(ScrollTrigger)

          if (sectionRef.current) {
            gsap.fromTo(
              ".about-image",
              { opacity: 0, scale: 0.8, rotation: -10 },
              {
                opacity: 1,
                scale: 1,
                rotation: 0,
                duration: 1.2,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 70%",
                },
              },
            )

            gsap.fromTo(
              ".about-text",
              { opacity: 0, x: 50 },
              {
                opacity: 1,
                x: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 70%",
                },
              },
            )

            gsap.fromTo(
              ".about-highlight",
              { opacity: 0, y: 30 },
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "back.out(1.7)",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 60%",
                },
              },
            )
          }
        })
      })
    }
  }, [])

  const highlights = [
    {
      icon: Code2,
      title: "MERN Stack Expert",
      description: "MongoDB, Express.js, React.js, Node.js",
    },
    {
      icon: Database,
      title: "RESTful APIs",
      description: "Scalable backend architectures",
    },
    {
      icon: Layers,
      title: "Microservices",
      description: "Modular system design",
    },
    {
      icon: Zap,
      title: "Real-time Apps",
      description: "WebSockets & Socket.io",
    },
  ]

  return (
    <SectionWrapper id="about" title="About Me" ref={sectionRef}>
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left side - Professional image card with decorative elements */}
          <div className="about-image space-y-6">
            <div className="relative">
              {/* Main image container with glassmorphism */}
              <div className="glass-card p-8 rounded-3xl bg-gradient-to-br from-primary/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-primary/30 shadow-2xl">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-primary/30 via-purple-500/30 to-pink-500/30 backdrop-blur-sm border-2 border-primary/50">
                  {/* Placeholder with gradient overlay */}
                  {/* <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-primary/20 flex items-center justify-center border-4 border-primary/40">
                        <span className="text-6xl font-bold text-primary">MA</span>
                      </div>
                      <p className="text-lg text-muted-foreground">Maroju Ajay</p>
                    </div>
                  </div> */}
                  <Image src="/DSC_4263.jpg" alt="Profile Image" width={120} height={120} className="w-full h-full object-cover" />
                  {/* Decorative gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 -right-4 glass-card px-6 py-3 rounded-xl bg-primary/20 backdrop-blur-lg border border-primary/40 shadow-xl">
                <p className="text-sm font-bold text-primary">Open to Work</p>
              </div>
            </div>

            {/* Contact quick info */}
            <div className="glass-card p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <p className="text-sm text-muted-foreground">Based in Hyderabad, India</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-green-500" />
                <p className="text-sm text-muted-foreground">Available for full-time opportunities</p>
              </div>
            </div>
          </div>

          {/* Right side - About text and details */}
          <div className="space-y-6">
            {/* Main about text */}
            <div className="about-text glass-card p-8 rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50 shadow-xl">
              <h3 className="text-2xl font-bold mb-4 text-foreground">Full Stack Developer</h3>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground mb-4">
                Results-driven Full Stack Developer with over{" "}
                <span className="text-primary font-semibold">6 months of experience</span> Entry-level MERN Stack Developer with foundational experience in MongoDB, Express.js, React.js, and Node.js. Familiar with building RESTful APIs, basic real-time features using WebSockets, microservices concepts, and implementing secure authentication mechanisms.
              </p>
              <p className="text-base md:text-lg leading-relaxed text-muted-foreground">
                Familiar with DevOps tools like Docker, CI/CD basics, and Redis, along with agile methodologies and clean code practices. Eager to apply strong problem-solving skills and a collaborative mindset to build reliable, production-ready applications while growing as a developer.
              </p>
            </div>

            {/* Professional focus areas */}
            <div className="about-text glass-card p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-purple-500/10 backdrop-blur-xl border border-primary/30 shadow-xl">
              <h4 className="text-lg font-semibold mb-4 text-primary">What I Bring to the Table</h4>
              <ul className="space-y-3">
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground leading-relaxed">
                    Building scalable, production-grade applications with modern tech stacks
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground leading-relaxed">
                    Strong foundation in data structures, algorithms, and system design
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground leading-relaxed">
                    Experience with cloud platforms (AWS) and containerization (Docker)
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2" />
                  <p className="text-muted-foreground leading-relaxed">
                    Collaborative team player with Agile/Scrum experience
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((item, index) => (
            <div
              key={index}
              className="about-highlight glass-card p-6 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50 hover:border-primary/50 shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center mb-4 group-hover:bg-primary/30 transition-colors">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-lg font-semibold mb-2 text-foreground">{item.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  )
}
