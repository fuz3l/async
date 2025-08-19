"use client"

import { motion } from "framer-motion"
import {
  Code,
  Smartphone,
  Palette,
  TrendingUp,
  Brain,
  Shield,
  ArrowRight,
  Zap,
  Layers,
  Target,
  CheckCircle,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function ServicesPage() {
  const services = [
    {
      icon: Code,
      title: "Quantum Web Forging",
      description: "Crafting web experiences that defy expectations with bleeding-edge technologies.",
      features: ["React & Next.js", "Full-Stack Sorcery", "API Alchemy", "Performance Transcendence"],
      price: "From $5,000",
      timeline: "4-8 weeks",
    },
    {
      icon: Smartphone,
      title: "Cybernetic App Engineering",
      description: "Engineering mobile applications that seamlessly integrate into the fabric of reality.",
      features: ["iOS & Android", "React Native", "UI/UX Cybernetics", "App Store Optimization"],
      price: "From $8,000",
      timeline: "6-12 weeks",
    },
    {
      icon: Palette,
      title: "Visionary Interface Design",
      description: "Designing interfaces that transcend mere aesthetics, creating immersive digital experiences.",
      features: ["User Cognition", "Wireframe Tomes", "Prototype Matrix", "Design Systems"],
      price: "From $3,000",
      timeline: "2-6 weeks",
    },
    {
      icon: TrendingUp,
      title: "Algorithmic Marketing",
      description: "Orchestrating marketing campaigns that adapt and evolve in real-time, maximizing impact.",
      features: ["SEO Domination", "Content Algorithms", "Social Media", "Analytics & Reporting"],
      price: "From $2,500/mo",
      timeline: "Ongoing",
    },
    {
      icon: Brain,
      title: "Artificial Intelligence",
      description: "Harnessing the power of AI to create intelligent solutions that redefine the future.",
      features: ["Machine Learning", "Neural Networks", "Data Synthesis", "Process Automation"],
      price: "From $10,000",
      timeline: "8-16 weeks",
    },
    {
      icon: Shield,
      title: "Strategic Consulting",
      description:
        "Providing strategic guidance and technical expertise to navigate the complexities of the digital age.",
      features: ["Technology Audits", "Architecture Blueprints", "Performance Reviews", "Growth Strategies"],
      price: "From $200/hr",
      timeline: "Flexible",
    },
  ]

  const process = [
    {
      step: "01",
      title: "Discovery & Strategy",
      description: "We dive deep into your vision, goals, and challenges to craft a strategic roadmap.",
    },
    {
      step: "02",
      title: "Design & Prototype",
      description: "Creating wireframes, mockups, and interactive prototypes that bring your ideas to life.",
    },
    {
      step: "03",
      title: "Development & Testing",
      description: "Building with cutting-edge technologies while ensuring quality through rigorous testing.",
    },
    {
      step: "04",
      title: "Launch & Optimization",
      description: "Deploying your solution and continuously optimizing for peak performance.",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="font-display font-black text-5xl md:text-7xl text-foreground mb-6">
              Our <span className="text-gradient-electric">Arsenal</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Cutting-edge services designed to transform your digital presence and revolutionize your business.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="card-electric rounded-3xl p-8 hover-electric group"
              >
                <div className="glass-button p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>

                <h3 className="font-display font-bold text-xl text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex justify-between items-center mb-4 text-sm">
                  <span className="text-primary font-semibold">{service.price}</span>
                  <span className="text-muted-foreground">{service.timeline}</span>
                </div>

                <motion.button
                  whileHover={{ x: 5 }}
                  className="w-full text-primary font-medium flex items-center justify-center gap-2 group-hover:gap-3 transition-all duration-300 hover-electric py-3 rounded-xl border border-primary/20"
                >
                  Explore the Future
                  <ArrowRight className="w-4 h-4" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-6">
              Our <span className="text-gradient-neon">Process</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A proven methodology that transforms ideas into revolutionary digital experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="card-neon rounded-2xl p-6 text-center hover-neon"
              >
                <div className="text-4xl font-display font-black text-gradient-electric mb-4">{step.step}</div>
                <h3 className="font-display font-bold text-lg text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-6">
                Why Choose <span className="text-gradient-neon">NEXUS</span>?
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-8">
                We don't just deliver projects – we craft digital revolutions that transform businesses and inspire
                users.
              </p>

              <div className="space-y-4">
                {[
                  "Cutting-edge technology stack",
                  "Proven track record of success",
                  "Dedicated project management",
                  "Post-launch support & optimization",
                  "Transparent communication",
                  "Competitive pricing & flexible terms",
                ].map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: Zap, title: "Lightning Fast", desc: "Optimized for speed and performance" },
                { icon: Layers, title: "Scalable", desc: "Built to grow with your business" },
                { icon: Target, title: "Results-Driven", desc: "Focused on measurable outcomes" },
                { icon: Shield, title: "Secure", desc: "Enterprise-grade security standards" },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="card-purple p-6 rounded-xl text-center hover-purple"
                >
                  <item.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-display font-bold text-foreground mb-2">{item.title}</h4>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card-neon rounded-3xl p-12"
          >
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground mb-6">
              Ready to <span className="text-gradient-electric">Transform</span> Your Business?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Let's discuss your project and create a custom solution that exceeds your expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg"
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/portfolio"
                className="btn-secondary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg"
              >
                View Our Work
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
