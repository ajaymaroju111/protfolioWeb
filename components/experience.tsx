"use client"

import { useEffect, useRef } from "react"
import SectionWrapper from "./section-wrapper"
import { Briefcase } from "lucide-react"

const experiences = [
  {
    title: "Software Development Intern",
    company: "Techpixe",
    location: "Hyderabad, India",
    period: "Feb 2025 – Aug 2025",
    description: [
      "Developed and maintained scalable e-commerce platforms (Patiofy, Z and Z Plus Shopping) using the MERN stack, enhancing backend and frontend performance for 1,000+ users",
      "Engineered JWT-based authentication, token refresh flows, and implemented role-based access control for users and vendors, leveraging Redis for secure session management",
      "Built and integrated real-time features using WebSockets, contributing to a modular, microservices-based system for improved scalability and maintainability",
      "Collaborated in Agile teams, participating in code reviews, and the end-to-end software development lifecycle (SDLC)",
    ],
  },
  {
    title: "Java Developer Intern",
    company: "CodeClause",
    location: "Hyderabad",
    period: "Jun 2023 – Aug 2023",
    description: [
      "Developed and maintained Java-based web applications, focusing on object-oriented programming (OOP), modular code design, and test-driven development",
      "Collaborated in Agile teams to oversee complete SDLC, including requirement analysis, design, implementation, code reviews, and deployment",
      "Engineered robust database management solutions using JDBC and SQL, optimizing queries for performance and ensuring data consistency across applications",
    ],
  },
  {
    title: "Web Developer Intern",
    company: "InternPe",
    location: "Hyderabad",
    period: "May 2023 - July 2023",
    description: [
      "Delivered responsive, cross-browser web applications using HTML, CSS, and JS, improving user retention and site usability",
      "Utilized version control and collaborated with designers and backend teams to implement new features and resolve bugs",
      "Embraced Agile methodology, contributing to quick iterations and efficient project delivery",
    ],
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      import("gsap").then(({ gsap }) => {
        import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
          gsap.registerPlugin(ScrollTrigger)

          if (sectionRef.current) {
            const cards = sectionRef.current.querySelectorAll(".experience-card")
            cards.forEach((card, index) => {
              gsap.fromTo(
                card,
                { opacity: 0, x: index % 2 === 0 ? -100 : 100 },
                {
                  opacity: 1,
                  x: 0,
                  duration: 0.8,
                  scrollTrigger: {
                    trigger: card,
                    start: "top 80%",
                  },
                },
              )
            })
          }
        })
      })
    }
  }, [])

  return (
    <SectionWrapper id="experience" title="Professional Experience" ref={sectionRef}>
      <div className="max-w-5xl mx-auto">
        <div className="relative">
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-purple-500 to-pink-500" />
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div key={index} className="experience-card relative pl-20">
                <div className="absolute left-4 top-6 w-8 h-8 rounded-full bg-primary flex items-center justify-center border-4 border-background">
                  <Briefcase className="w-4 h-4 text-primary-foreground" />
                </div>
                <div className="glass-card p-6 rounded-2xl bg-card/30 backdrop-blur-xl border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                      <p className="text-lg text-primary">
                        {exp.company} • {exp.location}
                      </p>
                    </div>
                    <p className="text-base text-muted-foreground mt-2 md:mt-0">{exp.period}</p>
                  </div>
                  <ul className="space-y-2">
                    {exp.description.map((item, i) => (
                      <li key={i} className="text-base text-muted-foreground flex items-start">
                        <span className="mr-2 mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  )
}
