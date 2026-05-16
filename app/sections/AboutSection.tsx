"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Target, Lightbulb, Palette, Code2, Layers, Users } from "lucide-react"
import Image from "next/image"

const expertise = [
  {
    icon: Target,
    title: "Strategic Design",
    description: "Aligning design decisions with business objectives and user needs through deep market research and competitive analysis.",
  },
  {
    icon: Lightbulb,
    title: "Product Thinking",
    description: "End-to-end product vision from concept to launch, ensuring every pixel serves a purpose and drives measurable outcomes.",
  },
  {
    icon: Palette,
    title: "Visual Excellence",
    description: "Creating stunning interfaces that balance aesthetics with functionality, following modern design principles and trends.",
  },
  {
    icon: Code2,
    title: "Engineering Mindset",
    description: "Bridging design and development with deep technical understanding, ensuring designs are feasible and performant.",
  },
  {
    icon: Layers,
    title: "Design Systems",
    description: "Building scalable component libraries and design tokens that ensure consistency across products and teams.",
  },
  {
    icon: Users,
    title: "User-Centric",
    description: "Putting users at the center of every decision through research, testing, and iterative refinement processes.",
  },
]

export function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Image Side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto lg:mx-0">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-amber-700/10 rounded-3xl blur-2xl" />
              <div className="relative overflow-hidden rounded-3xl border border-border/50">
                <Image
                  src="/images/profile.jpg"
                  alt="Abderaouf SAHEB"
                  width={600}
                  height={600}
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                />
              </div>
              {/* Floating Badge */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 glass rounded-2xl p-4 glow-subtle"
              >
                <div className="text-3xl font-bold text-gradient">7+</div>
                <div className="text-sm text-muted-foreground">Years Experience</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-sm font-semibold text-amber-500 uppercase tracking-widest mb-4 block">
                About Me
              </span>
              <h2 className="text-4xl lg:text-5xl font-bold mb-6">
                Designing the Future,
                <span className="text-gradient block mt-2">One Pixel at a Time</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-4 text-muted-foreground leading-relaxed mb-10"
            >
              <p>
                I'm Abderaouf SAHEB, a senior product designer and software engineer 
                with over 7 years of experience crafting digital products for startups 
                and enterprise clients across Europe, North America, and the Middle East.
              </p>
              <p>
                My approach combines strategic thinking with meticulous execution. I don't 
                just design interfaces — I architect experiences that drive business growth 
                and user satisfaction. From fintech platforms to AI dashboards, I've led design 
                initiatives that have raised millions in funding and served millions of users.
              </p>
              <p>
                With a background in software engineering, I bring a unique technical perspective 
                to design. I understand constraints, embrace possibilities, and collaborate 
                seamlessly with engineering teams to ship products that exceed expectations.
              </p>
            </motion.div>

            {/* Expertise Grid */}
            <div className="grid sm:grid-cols-2 gap-4">
              {expertise.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group p-4 rounded-xl glass hover:bg-accent/50 transition-all duration-300"
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/20 transition-colors">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
