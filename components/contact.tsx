"use client"

import { useEffect, useRef, useState } from "react"
import { Phone, Mail, Globe, MapPin } from "lucide-react"

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    restaurant: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormState({ name: "", email: "", restaurant: "", message: "" })
  }

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative py-32 lg:py-48 bg-secondary/20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Contact Info Side */}
          <div
            className={`transition-all duration-1000 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-12"
            }`}
          >
            {/* Section label */}
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-8 bg-primary" />
              <span className="font-sans text-xs uppercase tracking-[0.3em] text-primary">
                Get in Touch
              </span>
            </div>

            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-foreground">
              Let&apos;s Connect
              <span className="block text-primary mt-2">Directly</span>
            </h2>

            <p className="mt-8 font-sans text-lg leading-relaxed text-foreground/80 max-w-md">
              We believe in personal connection. Reach out directly to discuss 
              how Olive of the Isles can elevate your kitchen.
            </p>

            {/* Founder Info */}
            <div className="mt-12 p-8 bg-card border border-border/50">
              <p className="font-sans text-xs uppercase tracking-[0.2em] text-primary mb-4">
                Founder & Direct Contact
              </p>
              <h3 className="font-serif text-2xl text-foreground">
                The Olive of the Isles Team
              </h3>
              
              <div className="mt-6 space-y-4">
                <a
                  href="tel:+12393305202"
                  className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors duration-300 group"
                >
                  <Phone className="w-5 h-5 text-primary" />
                  <span className="font-sans">(239) 330-5202</span>
                </a>
                <a
                  href="mailto:charles@oliveoftheisles.com"
                  className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors duration-300 group"
                >
                  <Mail className="w-5 h-5 text-primary" />
                  <span className="font-sans">charles@oliveoftheisles.com</span>
                </a>
                <a
                  href="https://oliveoftheisles.com"
                  className="flex items-center gap-4 text-foreground/80 hover:text-primary transition-colors duration-300 group"
                >
                  <Globe className="w-5 h-5 text-primary" />
                  <span className="font-sans">oliveoftheisles.com</span>
                </a>
                <div className="flex items-center gap-4 text-foreground/80">
                  <MapPin className="w-5 h-5 text-primary" />
                  <span className="font-sans">Serving select regions</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div
            className={`transition-all duration-1000 delay-300 ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 translate-x-12"
            }`}
          >
            <div className="p-8 lg:p-10 bg-card border border-border/50">
              <h3 className="font-serif text-2xl text-foreground mb-2">
                Request a Tasting
              </h3>
              <p className="font-sans text-muted-foreground mb-8">
                Share your details and we&apos;ll be in touch to arrange a personal 
                introduction to our olive oil.
              </p>

              {isSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary text-2xl">✓</span>
                  </div>
                  <h4 className="font-serif text-xl text-foreground mb-2">
                    Thank You
                  </h4>
                  <p className="font-sans text-muted-foreground">
                    We&apos;ll be in touch soon to arrange your tasting.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label
                      htmlFor="name"
                      className="block font-sans text-sm text-foreground mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border text-foreground font-sans focus:outline-none focus:border-primary transition-colors duration-300"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block font-sans text-sm text-foreground mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border text-foreground font-sans focus:outline-none focus:border-primary transition-colors duration-300"
                      placeholder="john@restaurant.com"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="restaurant"
                      className="block font-sans text-sm text-foreground mb-2"
                    >
                      Restaurant Name
                    </label>
                    <input
                      type="text"
                      id="restaurant"
                      value={formState.restaurant}
                      onChange={(e) =>
                        setFormState({ ...formState, restaurant: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border text-foreground font-sans focus:outline-none focus:border-primary transition-colors duration-300"
                      placeholder="The Mediterranean Kitchen"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block font-sans text-sm text-foreground mb-2"
                    >
                      Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={formState.message}
                      onChange={(e) =>
                        setFormState({ ...formState, message: e.target.value })
                      }
                      className="w-full px-4 py-3 bg-background border border-border text-foreground font-sans focus:outline-none focus:border-primary transition-colors duration-300 resize-none"
                      placeholder="Tell us about your restaurant and what you&apos;re looking for..."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-primary text-primary-foreground font-sans text-sm uppercase tracking-wider hover:bg-primary/90 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Sending..." : "Send Request"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
