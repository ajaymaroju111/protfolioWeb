"use client"

import { useEffect, useRef } from "react"
import SectionWrapper from "./section-wrapper"

const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["JavaScript (ES6+)", "Java"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["React.js", "Redux", "Node.js", "Express.js", "Spring Boot", "Jest"],
  },
  {
    title: "Databases",
    skills: ["MongoDB", "MySQL"],
  },
  {
    title: "Web Technologies",
    skills: ["HTML5", "CSS3", "Tailwind CSS", "RESTful APIs", "WebSockets (Socket.io)"],
  },
  {
    title: "Cloud & DevOps",
    skills: ["AWS (EC2, S3)", "Docker", "GitLab CI/CD", "GitHub Actions", "Microservices"],
  },
  {
    title: "Tools & Practices",
    skills: ["Git", "Postman", "Swagger", "Agile/Scrum", "Code Reviews"],
  },
  {
    title: "Other Skills",
    skills: ["Kafka", "Redis", "Generative AI", "LLM Integrations", "Google Cloud"],
  },
]

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          gsap.registerPlugin(ScrollTrigger)

          if (sectionRef.current) {
            gsap.fromTo(
              sectionRef.current.querySelectorAll(".skill-card"),
              { opacity: 0, scale: 0.8, y: 50 },
              {
                opacity: 1,
                scale: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.1,
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top 70%",
                },
              },
            )
          }
        })
      })
    }
  }, [])

  return (
    <SectionWrapper id="skills" title="Technical Skills" ref={sectionRef}>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="skill-card glass-card p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl hover:shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <h3 className="text-2xl font-bold mb-4 text-primary">{category.title}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1.5 text-base rounded-full bg-primary/10 text-primary border border-primary/20"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
