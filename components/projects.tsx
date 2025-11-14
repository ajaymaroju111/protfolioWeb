"use client"

import { useEffect, useRef } from "react"
import SectionWrapper from "./section-wrapper"
import { Button } from "./ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Patiofy",
    description:
      "Full-Stack E-commerce Platform with scalable RESTful APIs, JWT authentication, real-time inventory updates using WebSockets, and microservices architecture",
    tech: ["Node.js", "Express.js", "AWS", "MongoDB", "JWT", "Docker", "GitLab CI/CD"],
    link: "https://patiofy.co.in",
    period: "March 2025 - June 2025",
  },
  {
    title: "Employee Management System",
    description:
      "Full Stack application with React.js frontend and Java Spring Boot backend, featuring JWT authentication, role-based access, and efficient employee operations",
    tech: ["Java", "Spring Boot", "React.js", "MySQL", "Tailwind CSS", "REST APIs", "JWT"],
    github: "#",
    period: "Sept 2025 - Oct 2025",
  },
  {
    title: "Z and Z Shopping",
    description:
      "Multi-Vendor E-commerce Platform with microservices architecture, Redis session management, and automated CI/CD pipelines",
    tech: ["Node.js", "AWS", "Express.js", "Redis", "MongoDB", "Microservices", "JWT"],
    link: "#",
    period: "Present",
  },
  {
    title: "Jazz Money",
    description:
      "React frontend project with responsive UI built using Tailwind CSS, featuring dynamic updates and interactive features",
    tech: ["React.js", "HTML", "CSS", "JavaScript", "Tailwind CSS"],
    link: "#",
    period: "Sep 2024 - Dec 2024",
  },
  {
    title: "Bank Management System",
    description:
      "Desktop banking application with Java Swing GUI, JDBC/MySQL integration, and features like transaction history, PDF export, and email notifications",
    tech: ["Java", "Swing GUI", "JDBC", "MySQL", "PDF Export"],
    github: "#",
    period: "Sep 2023 - Nov 2023",
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          gsap.registerPlugin(ScrollTrigger)

          if (sectionRef.current) {
            gsap.fromTo(
              sectionRef.current.querySelectorAll(".project-card"),
              { opacity: 0, y: 50 },
              {
                opacity: 1,
                y: 0,
                duration: 0.6,
                stagger: 0.15,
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
    <SectionWrapper id="projects" title="Featured Projects" ref={sectionRef}>
      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, index) => (
          <div
            key={index}
            className="project-card glass-card p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300"
          >
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
              <p className="text-sm text-muted-foreground">{project.period}</p>
            </div>
            <p className="text-base text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-sm rounded-md bg-primary/10 text-primary border border-primary/20"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              {project.link && (
                <Button
                  size="sm"
                  variant="default"
                  asChild
                  className="cursor-pointer hover:scale-105 transition-transform duration-300"
                >
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                </Button>
              )}
              {project.github && (
                <Button
                  size="sm"
                  variant="outline"
                  asChild
                  className="cursor-pointer hover:scale-105 transition-transform duration-300 bg-transparent"
                >
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </a>
                </Button>
              )}
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
