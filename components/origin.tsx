"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

export function Origin() {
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
    <section
      ref={sectionRef}
      id="origin"
      className="relative py-32 lg:py-48 overflow-hidden"
    >
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-secondary/30 -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <div
            className={`relative transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src="/images/olive-branch.jpg"
                alt="Fresh olive branches from Halkidiki, Greece"
                fill
                className="object-cover"
              />
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-primary/30 pointer-events-none" />
            </div>
            {/* Floating accent */}
            <div className="absolute -bottom-8 -right-8 bg-primary p-8 hidden lg:block">
              <p className="font-serif text-4xl text-primary-foreground font-light">
                Est. 2024
              </p>
            </div>
          </div>

          {/* Content Side */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            {/* Section label */}
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-8 bg-primary" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary">
                The Origin
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">
              From Halkidiki,
              <span className="block text-primary mt-2">Greece</span>
            </h2>

            <div className="mt-8 space-y-6 font-sans text-lg leading-relaxed text-foreground/80">
              <p>
                Nestled along the azure waters of the Aegean Sea, the Halkidiki 
                peninsula has nurtured olive trees for millennia. Here, ancient 
                groves stretch across sun-drenched hillsides, their roots deep in 
                soil enriched by centuries of Mediterranean tradition.
              </p>
              <p>
                Our olives are harvested at the precise moment of peak phenolic 
                content, cold-pressed within hours, and imported directly to 
                preserve every nuance of their extraordinary character.
              </p>
              <p>
                This is not simply olive oil. This is a connection to place, to 
                history, to the hands that have tended these trees through 
                generations.
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-8 pt-8 border-t border-border">
              <div>
                <p className="font-serif text-3xl text-primary">500+</p>
                <p className="font-sans text-sm text-muted-foreground mt-1">
                  Year-Old Trees
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-primary">24h</p>
                <p className="font-sans text-sm text-muted-foreground mt-1">
                  Harvest to Press
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl text-primary">100%</p>
                <p className="font-sans text-sm text-muted-foreground mt-1">
                  Single Origin
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
