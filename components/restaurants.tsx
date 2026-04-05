"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Users, Truck, MessageCircle, Star } from "lucide-react"

const benefits = [
  {
    icon: Users,
    title: "Personal Relationships",
    description: "Work directly with our founder. No middlemen, no corporate barriers — just genuine partnership.",
  },
  {
    icon: Truck,
    title: "Direct Delivery",
    description: "We deliver personally to your restaurant, ensuring product integrity and building real connection.",
  },
  {
    icon: MessageCircle,
    title: "Responsive Service",
    description: "Questions? Needs? A quick call connects you directly to someone who cares about your success.",
  },
  {
    icon: Star,
    title: "Consistent Quality",
    description: "Every delivery meets the same exceptional standard. Your dishes deserve nothing less.",
  },
]

export function Restaurants() {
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
      id="restaurants"
      className="relative py-32 lg:py-48 bg-secondary/20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div
          className={`max-w-3xl mb-20 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-4 mb-6">
            <span className="h-px w-8 bg-primary" />
            <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary">
              For Professionals
            </span>
          </div>

          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">
            For Chefs &
            <span className="text-primary"> Restaurants</span>
          </h2>

          <p className="mt-6 font-sans text-lg leading-relaxed text-foreground/70">
            We believe the best products deserve personal service. That&apos;s why we 
            work directly with restaurants — no distributors, no warehouses, no 
            impersonal transactions. Just quality olive oil, delivered with care.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Benefits Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {benefits.map((benefit, index) => (
              <div
                key={benefit.title}
                className={`p-6 bg-card border border-border/50 transition-all duration-500 hover:border-primary/50 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <benefit.icon className="w-6 h-6 text-primary mb-4" />
                <h3 className="font-serif text-lg text-foreground mb-2">
                  {benefit.title}
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>

          {/* Image and CTA */}
          <div
            className={`transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <div className="relative aspect-[4/3] overflow-hidden mb-8">
              <Image
                src="/images/chef-kitchen.jpg"
                alt="Professional chef using premium olive oil"
                fill
                className="object-cover"
              />
            </div>

            {/* CTA Card */}
            <div className="p-8 bg-card border border-primary/30">
              <h3 className="font-serif text-2xl text-foreground mb-4">
                Start a Partnership
              </h3>
              <p className="font-sans text-muted-foreground mb-6">
                Interested in bringing Olive of the Isles to your restaurant? 
                Schedule a tasting and discover what makes our oil different.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground text-sm tracking-wider uppercase font-sans hover:bg-primary/90 transition-all duration-300"
                >
                  Request a Tasting
                </Link>
                <Link
                  href="tel:+1234567890"
                  className="inline-flex items-center justify-center px-6 py-3 border border-border text-foreground text-sm tracking-wider uppercase font-sans hover:border-primary hover:text-primary transition-all duration-300"
                >
                  Call Direct
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
