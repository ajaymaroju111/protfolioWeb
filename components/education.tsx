"use client"

import { useEffect, useRef } from "react"
import SectionWrapper from "./section-wrapper"
import { GraduationCap } from "lucide-react"

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          gsap.registerPlugin(ScrollTrigger)

          if (sectionRef.current) {
            gsap.fromTo(
              sectionRef.current.querySelector(".education-card"),
              { opacity: 0, y: 50 },
              {
                opacity: 1,
                y: 0,
                duration: 0.8,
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
    <SectionWrapper id="education" title="Education" ref={sectionRef}>
      <div className="w-full max-w-[1440px] mx-auto px-6 md:px-12 lg:px-20">
        <div className="education-card glass-card p-8 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl">
          <div className="flex items-start gap-6">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 border-2 border-primary/20">
              <GraduationCap className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                <h3 className="text-2xl font-bold text-foreground">
                  Bachelor of Technology in Computer Science and Engineering
                </h3>
                <p className="text-base text-muted-foreground mt-2 md:mt-0">2020 - 2024</p>
              </div>
              <p className="text-xl text-primary mb-2">St Mary's Engineering College</p>
              <p className="text-base text-muted-foreground">Jawaharlal Nehru Technological University, Hyderabad</p>
              <p className="text-base text-muted-foreground mt-4 leading-relaxed">
                Completed hands-on training in Java and SQL, with a focus on core programming concepts, object-oriented
                design, and database management. Gained practical experience through real-world problem-solving,
                enhancing technical proficiency and job readiness in the software development field.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
