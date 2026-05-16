"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Search, Compass, PenTool, Layers, Paintbrush, TestTube, Sparkles, Rocket } from "lucide-react"

const processSteps = [
  {
    number: "01",
    title: "Discovery",
    description: "Deep dive into your business, users, and market. We uncover insights through stakeholder interviews, competitive analysis, and user research to build a solid foundation.",
    icon: Search,
    color: "from-blue-500/20 to-cyan-500/10",
    deliverables: ["User Interviews", "Competitive Analysis", "Stakeholder Map", "Research Report"],
  },
  {
    number: "02",
    title: "Strategy",
    description: "Transform insights into actionable design strategies. We define user personas, journey maps, and information architecture that guides every design decision.",
    icon: Compass,
    color: "from-emerald-500/20 to-teal-500/10",
    deliverables: ["User Personas", "Journey Maps", "IA Diagram", "Strategy Doc"],
  },
  {
    number: "03",
    title: "Wireframing",
    description: "Rapid ideation and structural exploration. Low-fidelity wireframes validate layout concepts, content hierarchy, and user flows before visual design begins.",
    icon: PenTool,
    color: "from-amber-500/20 to-orange-500/10",
    deliverables: ["Low-fi Wireframes", "User Flows", "Sitemap", "Content Strategy"],
  },
  {
    number: "04",
    title: "Prototyping",
    description: "Interactive prototypes bring concepts to life. High-fidelity clickable prototypes enable realistic user testing and clear stakeholder communication.",
    icon: Layers,
    color: "from-violet-500/20 to-purple-500/10",
    deliverables: ["Hi-fi Prototype", "Interaction Specs", "Animation Guide", "Clickable Demo"],
  },
  {
    number: "05",
    title: "Visual Design",
    description: "Pixel-perfect interfaces that embody your brand. We craft stunning visuals with meticulous attention to typography, color, spacing, and every micro-detail.",
    icon: Paintbrush,
    color: "from-rose-500/20 to-pink-500/10",
    deliverables: ["UI Screens", "Design System", "Style Guide", "Asset Library"],
  },
  {
    number: "06",
    title: "Testing",
    description: "Rigorous validation with real users. Usability testing, A/B experiments, and analytics review ensure the design performs and delights.",
    icon: TestTube,
    color: "from-indigo-500/20 to-blue-500/10",
    deliverables: ["Usability Tests", "A/B Results", "Analytics Review", "Feedback Report"],
  },
  {
    number: "07",
    title: "Refinement",
    description: "Iterative polish based on data and feedback. We fine-tune interactions, accessibility, and performance for a flawless final product.",
    icon: Sparkles,
    color: "from-yellow-500/20 to-amber-500/10",
    deliverables: ["Design QA", "Accessibility Audit", "Performance Check", "Final Specs"],
  },
  {
    number: "08",
    title: "Launch",
    description: "Seamless handoff and launch support. We provide developer-ready assets, documentation, and ongoing support to ensure perfect implementation.",
    icon: Rocket,
    color: "from-green-500/20 to-emerald-500/10",
    deliverables: ["Dev Handoff", "Documentation", "Launch Support", "Post-launch Review"],
  },
]

function ProcessCard({ step, index }: { step: typeof processSteps[0]; index: number }) {
  const Icon = step.icon
  const isEven = index % 2 === 0

  return (
    <motion.div
      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      <div className={`flex flex-col lg:flex-row items-start gap-6 lg:gap-10 ${isEven ? '' : 'lg:flex-row-reverse'}`}>
        {/* Number & Icon */}
        <div className="flex-shrink-0 relative">
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${step.color} border border-border/50 flex items-center justify-center`}>
            <Icon className="w-8 h-8 text-foreground" />
          </div>
          <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center text-sm font-bold">
            {step.number}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
          <p className="text-muted-foreground leading-relaxed mb-4">
            {step.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {step.deliverables.map((item) => (
              <span
                key={item}
                className="px-3 py-1 rounded-full text-xs font-medium bg-accent/50 text-muted-foreground border border-border/50"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export function ProcessSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="process" className="relative py-32 lg:py-40">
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
            My Process
          </span>
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            From Concept to
            <span className="text-gradient block mt-2">Launch & Beyond</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A battle-tested design process refined through 50+ projects. 
            Every step is intentional, every deliverable is premium.
          </p>
        </motion.div>

        {/* Process Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-10 lg:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-amber-500/50 via-amber-500/20 to-transparent hidden lg:block" />

          <div className="space-y-16 lg:space-y-24">
            {processSteps.map((step, index) => (
              <ProcessCard key={step.number} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
