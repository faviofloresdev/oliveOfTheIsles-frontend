"use client"

import { useEffect, useRef, useState } from "react"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "The moment I tasted this oil, I knew it would become a cornerstone of my kitchen. The quality is unmistakable — it elevates every dish it touches.",
    author: "Executive Chef",
    restaurant: "Fine Dining Restaurant",
    location: "New York, NY",
  },
  {
    quote:
      "Working directly with the founder makes all the difference. The personal service and consistent quality keep us coming back.",
    author: "Head Chef",
    restaurant: "Mediterranean Bistro",
    location: "Chicago, IL",
  },
  {
    quote:
      "Our guests notice the difference. When they ask about our olive oil, I know we&apos;re serving something exceptional.",
    author: "Restaurant Owner",
    restaurant: "Farm-to-Table Kitchen",
    location: "Los Angeles, CA",
  },
]

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-48 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          className={`text-center max-w-3xl mx-auto mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-8 bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary">
              Testimonials
            </span>
            <span className="h-px w-8 bg-primary" />
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">
            Trusted by
            <span className="text-primary"> Chefs</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`group relative p-8 bg-card/50 border border-border/50 hover:border-primary/30 transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Quote Icon */}
              <Quote className="w-10 h-10 text-primary/30 mb-6 group-hover:text-primary/50 transition-colors duration-300" />

              {/* Quote Text */}
              <blockquote className="font-serif text-lg leading-relaxed text-foreground/90 mb-8">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="pt-6 border-t border-border/50">
                <p className="font-sans text-sm font-medium text-foreground">
                  {testimonial.author}
                </p>
                <p className="font-sans text-sm text-primary mt-1">
                  {testimonial.restaurant}
                </p>
                <p className="font-sans text-xs text-muted-foreground mt-1">
                  {testimonial.location}
                </p>
              </div>

              {/* Decorative corner */}
              <div className="absolute bottom-0 right-0 w-16 h-16 border-r-2 border-b-2 border-primary/20 group-hover:border-primary/40 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
