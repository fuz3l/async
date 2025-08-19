"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState, useEffect } from "react"
import { ArrowRight, Rocket, Zap, Eye, Lightbulb, Cpu, Hexagon, Code, Smartphone, Palette } from "lucide-react"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function HomePage() {
  const [showBackToTop, setShowBackToTop] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400)
    }

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)

    return () => {
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }



  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  const floatingVariants = {
    animate: {
      y: [-10, 10, -10],
      rotate: [0, 5, -5, 0],
      transition: {
        duration: 6,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut" as const,
      },
    },
  }

  // Sample services for overview section
  const servicesOverview = [
    {
      icon: Code,
      title: "Quantum Web Forging",
      description: "Crafting web experiences that defy expectations with bleeding-edge technologies.",
    },
    {
      icon: Smartphone,
      title: "Cybernetic App Engineering",
      description: "Engineering mobile applications that seamlessly integrate into the fabric of reality.",
    },
    {
      icon: Palette,
      title: "Visionary Interface Design",
      description: "Designing interfaces that transcend mere aesthetics, creating immersive digital experiences.",
    },
  ]

  // Sample projects for overview section
  const projectsOverview = [
    {
      title: "Neural Commerce Platform",
      description: "AI-powered e-commerce platform with predictive analytics.",
      image: "/modern-ecommerce-website.png",
      category: "Web Development",
    },
    {
      title: "Quantum Finance App",
      description: "Revolutionary fintech mobile application with blockchain integration.",
      image: "/fintech-mobile-app.png",
      category: "Mobile App",
    },
    {
      title: "Creative AI Studio",
      description: "Next-generation content creation platform powered by AI.",
      image: "/ai-content-generation-interface.png",
      category: "AI/ML",
    },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 relative overflow-hidden min-h-screen flex items-center">
        {/* Floating Geometric Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="absolute top-20 left-10 w-32 h-32 border border-primary/30 rounded-lg rotate-45 animate-glow-rotate"
          />
          <motion.div
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 1 }}
            className="absolute top-40 right-20 w-24 h-24 border border-purple-glow/30 rounded-full animate-pulse-neon"
          />
          <motion.div
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 2 }}
            className="absolute bottom-40 left-1/4 w-20 h-20 border border-electric-blue/30 rounded-lg animate-float-slow"
          />
          <motion.div
            variants={floatingVariants}
            animate="animate"
            transition={{ delay: 0.5 }}
            className="absolute top-1/2 right-1/3"
          >
            <Hexagon className="w-16 h-16 text-primary/20 animate-glow-rotate" />
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="card-neon rounded-3xl p-12 mx-auto max-w-5xl relative hover-electric"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="absolute -top-4 left-1/2 transform -translate-x-1/2"
            >
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="glass-button p-3 rounded-full animate-pulse-neon"
              >
                <Cpu className="w-6 h-6 text-primary" />
              </motion.div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-display font-black text-5xl md:text-8xl text-foreground mb-6"
            >
              Digital
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-gradient-electric block"
              >
                REVOLUTION
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed"
            >
              We don't just build websites. We craft digital experiences that push boundaries, challenge conventions,
              and redefine what's possible in the digital realm.
            </motion.p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
            >
              <motion.div variants={itemVariants}>
                <Link
                  href="/contact"
                  className="neon-gradient text-white px-8 py-4 rounded-full font-display font-bold text-lg hover-neon transition-all duration-300 flex items-center gap-2"
                >
                  Start Revolution
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  >
                    <Rocket className="w-5 h-5" />
                  </motion.div>
                </Link>
              </motion.div>

              <motion.div variants={itemVariants}>
                <Link
                  href="/portfolio"
                  className="glass-button px-8 py-4 rounded-full font-display font-semibold text-lg text-foreground hover-electric"
                >
                  Explore Work
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12"
            >
              {[
                { icon: Zap, title: "Lightning Speed", desc: "Blazing fast performance", color: "neon" },
                { icon: Eye, title: "Visionary Design", desc: "Cutting-edge aesthetics", color: "electric" },
                { icon: Lightbulb, title: "Innovation First", desc: "Revolutionary solutions", color: "purple" },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  variants={itemVariants}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className={`card-${feature.color} p-6 rounded-2xl text-center hover-${feature.color} cursor-pointer`}
                >
                  <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>
                    <feature.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  </motion.div>
                  <h3 className="font-display font-bold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
            whileHover={{ scale: 1.1 }}
            className="glass-button p-3 rounded-full cursor-pointer hover-neon"
            onClick={() => document.getElementById("services-overview")?.scrollIntoView({ behavior: "smooth" })}
          >
            <div className="w-1 h-6 neon-gradient rounded-full mx-auto"></div>
          </motion.div>
        </motion.div>
      </section>

      {/* Services Overview Section */}
      <section id="services-overview" className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-black text-4xl md:text-6xl text-foreground mb-6">
              Our <span className="text-gradient-electric">Arsenal</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Cutting-edge services designed to transform your digital presence and revolutionize your business.
            </p>
            <Link
              href="/services"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold"
            >
              View All Services
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {servicesOverview.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="card-electric rounded-3xl p-8 hover-electric group"
              >
                <div className="glass-button p-4 rounded-2xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Overview Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-black text-4xl md:text-6xl text-foreground mb-6">
              Digital <span className="text-gradient-neon">Masterpieces</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
              Explore our portfolio of revolutionary projects that have redefined digital experiences.
            </p>
            <Link
              href="/portfolio"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold"
            >
              View Full Portfolio
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {projectsOverview.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="card-neon rounded-3xl overflow-hidden hover-neon group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <div className="glass-card p-4 rounded-2xl backdrop-blur-xl">
                      <span className="text-foreground font-medium">View Project</span>
                    </div>
                  </motion.div>
                </div>
                <div className="p-6">
                  <span className="glass-button px-3 py-1 rounded-full text-sm font-medium text-primary mb-3 inline-block">
                    {project.category}
                  </span>
                  <h3 className="font-display font-bold text-xl text-foreground mb-3">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="card-neon rounded-3xl p-12"
          >
            <h2 className="font-display font-black text-3xl md:text-4xl text-foreground mb-6">
              Ready to Start Your <span className="text-gradient-electric">Digital Revolution</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Let's collaborate to create something extraordinary that pushes the boundaries of what's possible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg"
              >
                Start Your Project
                <Rocket className="w-5 h-5" />
              </Link>
              <Link
                href="/about"
                className="btn-secondary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg"
              >
                Learn About Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Back to Top Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onClick={scrollToTop}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed bottom-8 right-8 glass-button p-4 rounded-full hover-neon z-40"
          >
            <ArrowRight className="w-5 h-5 -rotate-90" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  )
}
