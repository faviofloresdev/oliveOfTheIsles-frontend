"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

const attributes = [
  { label: "Aroma", value: "Fresh grass, green tomato, artichoke" },
  { label: "Flavor", value: "Robust, complex, harmoniously balanced" },
  { label: "Finish", value: "Peppery warmth with almond notes" },
  { label: "Body", value: "Medium-full, elegant viscosity" },
]

export function Culinary() {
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
      id="culinary"
      className="relative py-32 lg:py-48 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Content Side */}
          <div
            className={`order-2 lg:order-1 transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            {/* Section label */}
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-8 bg-primary" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary">
                Culinary Excellence
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">
              Elevate Every
              <span className="block text-primary mt-2">Dish</span>
            </h2>

            <p className="mt-8 font-sans text-lg leading-relaxed text-foreground/80">
              In the hands of a skilled chef, exceptional olive oil transforms 
              from ingredient to instrument. It becomes the thread that weaves 
              through a dish, connecting flavors, amplifying subtleties, and 
              adding a dimension that elevates the ordinary to the extraordinary.
            </p>

            {/* Tasting Notes */}
            <div className="mt-12 space-y-4">
              <h3 className="font-serif text-xl text-foreground mb-6">
                Tasting Profile
              </h3>
              {attributes.map((attr, index) => (
                <div
                  key={attr.label}
                  className={`flex justify-between items-center py-4 border-b border-border/50 transition-all duration-500 ${
                    isVisible
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-4"
                  }`}
                  style={{ transitionDelay: `${400 + index * 100}ms` }}
                >
                  <span className="font-sans text-sm uppercase tracking-wider text-muted-foreground">
                    {attr.label}
                  </span>
                  <span className="font-serif text-base text-foreground">
                    {attr.value}
                  </span>
                </div>
              ))}
            </div>

            {/* Usage suggestions */}
            <div className="mt-12 p-6 bg-secondary/30 border-l-2 border-primary">
              <p className="font-sans text-sm text-foreground/80 italic">
                Ideal for finishing dishes, drizzling over grilled proteins, 
                enhancing fresh vegetables, or creating refined vinaigrettes 
                and emulsions.
              </p>
            </div>
          </div>

          {/* Image Side */}
          <div
            className={`order-1 lg:order-2 relative transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative aspect-square overflow-hidden">
              <Image
                src="/images/gourmet-dish.jpg"
                alt="Gourmet dish finished with premium olive oil"
                fill
                className="object-cover"
              />
              {/* Decorative frame */}
              <div className="absolute inset-4 border border-primary/30 pointer-events-none" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
