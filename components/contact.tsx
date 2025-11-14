"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import SectionWrapper from "./section-wrapper"
import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"
import { Mail, Phone, Linkedin, Github } from "lucide-react"

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          gsap.registerPlugin(ScrollTrigger)

          if (sectionRef.current) {
            gsap.fromTo(
              sectionRef.current.querySelectorAll(".contact-item"),
              { opacity: 0, y: 30 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 80%",
                },
              },
            )
          }
        })
      })
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Form submission logic would go here
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <SectionWrapper id="contact" title="Get In Touch" ref={sectionRef}>
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="contact-item glass-card p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl">
            <h3 className="text-2xl font-bold mb-6 text-foreground">Contact Information</h3>
            <div className="space-y-4">
              <a
                href="mailto:marojuajay111@gmail.com"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <span>marojuajay111@gmail.com</span>
              </a>
              <a
                href="tel:+919948332800"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone className="w-5 h-5" />
                </div>
                <span>+91 9948332800</span>
              </a>
              <a
                href="https://linkedin.com/in/maroju-ajay"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Linkedin className="w-5 h-5" />
                </div>
                <span>LinkedIn Profile</span>
              </a>
              <a
                href="https://github.com/maroju-ajay"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group cursor-pointer"
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Github className="w-5 h-5" />
                </div>
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="contact-item glass-card p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl"
          >
            <h3 className="text-2xl font-bold mb-6 text-foreground">Send a Message</h3>
            <div className="space-y-4">
              <div>
                <Input
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="bg-background/50"
                />
              </div>
              <div>
                <Input
                  type="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className="bg-background/50"
                />
              </div>
              <div>
                <Textarea
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  rows={5}
                  className="bg-background/50 resize-none"
                />
              </div>
              <Button
                type="submit"
                className="w-full cursor-pointer hover:scale-105 transition-transform duration-300"
                size="lg"
              >
                Send Message
              </Button>
            </div>
          </form>
        </div>
      </div>
    </SectionWrapper>
  )
}
