"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CEO & Founder",
    company: "NeuralFlow AI",
    image: "SC",
    rating: 5,
    text: "Abderaouf transformed our AI platform from a functional prototype into a world-class product. His strategic thinking and attention to detail are unmatched. Our user engagement increased by 340% after the redesign. He doesn't just design — he elevates entire product visions.",
    project: "NeuralFlow AI Platform",
  },
  {
    name: "Marcus Weber",
    role: "VP of Product",
    company: "VaultPay Fintech",
    image: "MW",
    rating: 5,
    text: "Working with Abderaouf was a game-changer for our fintech app. He understood the complex regulatory requirements while creating an interface that feels effortless. Our app store rating jumped from 3.2 to 4.8 within two months of launch. Truly exceptional work.",
    project: "VaultPay Mobile App",
  },
  {
    name: "Elena Rodriguez",
    role: "Design Director",
    company: "DigitalCraft Agency",
    image: "ER",
    rating: 5,
    text: "As a design agency, we have high standards. Abderaouf exceeded every expectation. His design system work for our enterprise clients has become the gold standard we reference. The component library he built reduced our design-to-dev handoff time by 60%.",
    project: "Enterprise Design Systems",
  },
  {
    name: "James O'Connor",
    role: "CTO",
    company: "SentinelGuard Security",
    image: "JO",
    rating: 5,
    text: "Cybersecurity dashboards are notoriously complex, but Abderaouf made ours intuitive and visually stunning. He has this rare ability to simplify complexity without losing depth. Our SOC team productivity improved significantly, and client feedback has been overwhelmingly positive.",
    project: "SentinelGuard Dashboard",
  },
  {
    name: "Aisha Patel",
    role: "Head of Digital",
    company: "LuxeMarket",
    image: "AP",
    rating: 5,
    text: "The luxury e-commerce experience Abderaouf created for us is nothing short of extraordinary. Every interaction feels premium, every transition is thoughtful. Our conversion rate increased by 45% and average order value went up 28%. He truly understands luxury.",
    project: "LuxeMarket Platform",
  },
  {
    name: "David Kim",
    role: "Founder",
    company: "FocusFlow",
    image: "DK",
    rating: 5,
    text: "Abderaouf took our productivity app from concept to App Store feature in 4 months. His understanding of mobile UX patterns and user psychology is remarkable. We now have 300K+ active users and a 4.9 star rating. Best design investment we've ever made.",
    project: "FocusFlow App",
  },
]

function TestimonialCard({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative p-8 rounded-2xl glass hover:bg-accent/20 transition-all duration-500"
    >
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 opacity-10">
        <Quote className="w-12 h-12 text-amber-500" />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: testimonial.rating }).map((_, i) => (
          <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
        ))}
      </div>

      {/* Text */}
      <p className="text-muted-foreground leading-relaxed mb-6 text-sm lg:text-base">
        "{testimonial.text}"
      </p>

      {/* Project Tag */}
      <div className="mb-6">
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-500 border border-amber-500/20">
          {testimonial.project}
        </span>
      </div>

      {/* Author */}
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500/20 to-amber-700/10 border border-amber-500/20 flex items-center justify-center text-sm font-bold text-amber-500">
          {testimonial.image}
        </div>
        <div>
          <div className="font-semibold">{testimonial.name}</div>
          <div className="text-sm text-muted-foreground">
            {testimonial.role} at {testimonial.company}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="testimonials" className="relative py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Trusted by
            <span className="text-gradient block mt-2">Industry Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it. Here's what founders, product leaders, 
            and agencies say about working together.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={testimonial.name} testimonial={testimonial} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
