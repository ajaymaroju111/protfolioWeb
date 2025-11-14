"use client"

import { useEffect, useRef } from "react"
import SectionWrapper from "./section-wrapper"
import { Trophy } from "lucide-react"

const achievements = [
  {
    title: "Coding Champ",
    organization: "St Mary's Engineering College",
    date: "Jan 2024",
    description:
      "Won a college coding competition, enhancing coding and problem-solving skills while demonstrating critical thinking and the ability to perform under pressure",
  },
]

export default function Achievements() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          gsap.registerPlugin(ScrollTrigger)

          if (sectionRef.current) {
            gsap.fromTo(
              sectionRef.current.querySelectorAll(".achievement-card"),
              { opacity: 0, y: 50 },
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
                stagger: 0.2,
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

  return (
    <SectionWrapper id="achievements" title="Achievements & Awards" ref={sectionRef}>
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        {achievements.map((achievement, index) => (
          <div
            key={index}
            className="achievement-card glass-card p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex items-start gap-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 border-2 border-primary/20">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                  <h3 className="text-2xl font-bold text-foreground">{achievement.title}</h3>
                  <p className="text-base text-muted-foreground mt-1 md:mt-0">{achievement.date}</p>
                </div>
                <p className="text-lg text-primary mb-2">{achievement.organization}</p>
                <p className="text-base text-muted-foreground leading-relaxed">{achievement.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
