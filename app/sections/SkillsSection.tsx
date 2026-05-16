"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { 
  Palette, 
  Brain, 
  Box, 
  Layers, 
  MousePointerClick, 
  Figma, 
  Search, 
  Code2,
  TrendingUp,
  GitBranch,
  Smartphone,
  Monitor
} from "lucide-react"

const skillCategories = [
  {
    title: "UI Design",
    icon: Palette,
    level: 98,
    description: "Pixel-perfect interfaces with meticulous attention to detail, spacing, and visual hierarchy.",
    tools: ["Figma", "Sketch", "Adobe XD", "Principle"],
  },
  {
    title: "UX Strategy",
    icon: Brain,
    level: 95,
    description: "User-centered design thinking, journey mapping, and strategic product decisions.",
    tools: ["User Research", "A/B Testing", "Analytics", "Heatmaps"],
  },
  {
    title: "Product Design",
    icon: Box,
    level: 96,
    description: "End-to-end product design from ideation to launch, balancing user needs with business goals.",
    tools: ["Roadmapping", "MVP Design", "Go-to-Market", "KPIs"],
  },
  {
    title: "Design Systems",
    icon: Layers,
    level: 94,
    description: "Scalable component libraries, design tokens, and documentation for enterprise teams.",
    tools: ["Tokens", "Components", "Documentation", "Governance"],
  },
  {
    title: "Interaction Design",
    icon: MousePointerClick,
    level: 92,
    description: "Meaningful micro-interactions, transitions, and motion design that delight users.",
    tools: ["Framer", "After Effects", "Lottie", "CSS Animations"],
  },
  {
    title: "Prototyping",
    icon: Figma,
    level: 97,
    description: "High-fidelity interactive prototypes for testing, stakeholder presentations, and developer handoff.",
    tools: ["Figma Prototyping", "ProtoPie", "Framer", "Webflow"],
  },
  {
    title: "User Research",
    icon: Search,
    level: 90,
    description: "Qualitative and quantitative research methods to uncover insights and validate assumptions.",
    tools: ["Interviews", "Surveys", "Usability Testing", "Card Sorting"],
  },
  {
    title: "Frontend Awareness",
    icon: Code2,
    level: 88,
    description: "Deep understanding of React, Next.js, CSS, and modern web technologies for feasible designs.",
    tools: ["React", "Next.js", "Tailwind", "TypeScript"],
  },
  {
    title: "Data Visualization",
    icon: TrendingUp,
    level: 91,
    description: "Transforming complex data into intuitive, actionable visual representations.",
    tools: ["D3.js", "Chart.js", "Tableau", "Figma Plugins"],
  },
  {
    title: "Version Control",
    icon: GitBranch,
    level: 85,
    description: "Collaborative design workflows with Git, branching strategies, and design file management.",
    tools: ["Git", "Abstract", "Figma Branching", "Storybook"],
  },
  {
    title: "Mobile Design",
    icon: Smartphone,
    level: 96,
    description: "Native iOS and Android design patterns, responsive layouts, and mobile-first thinking.",
    tools: ["iOS HIG", "Material Design", "Adaptive UI", "Gestures"],
  },
  {
    title: "Responsive Web",
    icon: Monitor,
    level: 95,
    description: "Fluid layouts that work beautifully across all devices, from mobile to ultra-wide displays.",
    tools: ["CSS Grid", "Flexbox", "Breakpoints", "Container Queries"],
  },
]

function SkillCard({ skill, index }: { skill: typeof skillCategories[0]; index: number }) {
  const Icon = skill.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="group relative p-6 rounded-2xl glass hover:bg-accent/30 transition-all duration-500"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="p-3 rounded-xl bg-amber-500/10 text-amber-500 group-hover:bg-amber-500/20 transition-colors">
          <Icon className="w-6 h-6" />
        </div>
        <div className="text-2xl font-bold text-gradient">{skill.level}%</div>
      </div>

      <h3 className="text-lg font-bold mb-2 group-hover:text-amber-500 transition-colors">
        {skill.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
        {skill.description}
      </p>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-border rounded-full overflow-hidden mb-4">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full"
        />
      </div>

      {/* Tools */}
      <div className="flex flex-wrap gap-1.5">
        {skill.tools.map((tool) => (
          <span
            key={tool}
            className="px-2 py-0.5 rounded-md text-xs font-medium bg-background/50 text-muted-foreground border border-border/30"
          >
            {tool}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="relative py-32 lg:py-40">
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
            Expertise
          </span>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Skills &
            <span className="text-gradient block mt-2">Capabilities</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit refined over 7+ years of designing products 
            for startups and enterprise clients worldwide.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
          {skillCategories.map((skill, index) => (
            <SkillCard key={skill.title} skill={skill} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
