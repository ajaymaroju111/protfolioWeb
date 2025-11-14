import { forwardRef, type ReactNode } from "react"

interface SectionWrapperProps {
  id: string
  title: string
  children: ReactNode
}

const SectionWrapper = forwardRef<HTMLDivElement, SectionWrapperProps>(({ id, title, children }, ref) => {
  return (
    <section id={id} ref={ref} className="py-20 px-4 relative">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-primary via-purple-500 to-pink-500 bg-clip-text text-transparent">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
})

SectionWrapper.displayName = "SectionWrapper"

export default SectionWrapper
