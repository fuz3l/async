"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { ExternalLink, Github, ArrowRight, Filter } from "lucide-react"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All")

  const projects = [
    {
      id: 1,
      title: "Neural Commerce Platform",
      description: "AI-powered e-commerce platform with predictive analytics and personalized shopping experiences.",
      category: "Web Development",
      image: "/modern-ecommerce-website.png",
      technologies: ["React", "Node.js", "AI/ML", "PostgreSQL"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      id: 2,
      title: "Quantum Finance App",
      description: "Revolutionary fintech mobile application with blockchain integration and real-time trading.",
      category: "Mobile App",
      image: "/fintech-mobile-app.png",
      technologies: ["React Native", "Blockchain", "WebSocket", "MongoDB"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      id: 3,
      title: "MedTech Dashboard",
      description: "Advanced healthcare analytics dashboard with patient monitoring and predictive diagnostics.",
      category: "Web Development",
      image: "/healthcare-dashboard.png",
      technologies: ["Vue.js", "Python", "TensorFlow", "MySQL"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      id: 4,
      title: "Creative AI Studio",
      description: "Next-generation content creation platform powered by artificial intelligence and machine learning.",
      category: "AI/ML",
      image: "/ai-content-generation-interface.png",
      technologies: ["Python", "OpenAI", "FastAPI", "Redis"],
      liveUrl: "#",
      githubUrl: "#",
      featured: true,
    },
    {
      id: 5,
      title: "Culinary Experience Hub",
      description: "Immersive restaurant website with AR menu visualization and online reservation system.",
      category: "Design",
      image: "/restaurant-website-design.png",
      technologies: ["Next.js", "Three.js", "Stripe", "Supabase"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      id: 6,
      title: "FitTech Ecosystem",
      description: "Comprehensive fitness tracking application with social features and personalized coaching.",
      category: "Mobile App",
      image: "/fitness-tracking-app.png",
      technologies: ["Flutter", "Firebase", "HealthKit", "GraphQL"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      id: 7,
      title: "Brand Identity System",
      description: "Complete brand identity and design system for a cutting-edge tech startup.",
      category: "Design",
      image: "/brand-identity-design-system.png",
      technologies: ["Figma", "Adobe CC", "Design Tokens", "Storybook"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
    {
      id: 8,
      title: "Smart Home Dashboard",
      description: "Intelligent home automation control center with IoT device integration and energy monitoring.",
      category: "Web Development",
      image: "/smart-home-dashboard.png",
      technologies: ["React", "IoT", "WebSocket", "InfluxDB"],
      liveUrl: "#",
      githubUrl: "#",
      featured: false,
    },
  ]

  const categories = ["All", "Web Development", "Mobile App", "Design", "AI/ML"]

  const filteredProjects =
    activeFilter === "All" ? projects : projects.filter((project) => project.category === activeFilter)

  const featuredProjects = projects.filter((project) => project.featured)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="font-display font-black text-5xl md:text-7xl text-foreground mb-6">
              Digital <span className="text-gradient-neon">Masterpieces</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Explore our portfolio of revolutionary projects that have redefined digital experiences and pushed
              creative boundaries.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Projects */}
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
              Featured <span className="text-gradient-electric">Work</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our most impactful projects that showcase innovation and excellence.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.slice(0, 4).map((project, index) => (
              <motion.div
                key={project.id}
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
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <div className="glass-card p-6 rounded-2xl backdrop-blur-xl">
                      <div className="flex items-center gap-4">
                        <motion.a
                          href={project.liveUrl}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="glass-button p-3 rounded-full text-primary hover-neon"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                          href={project.githubUrl}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="glass-button p-3 rounded-full text-primary hover-neon"
                        >
                          <Github className="w-5 h-5" />
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>

                  <div className="absolute top-4 left-4">
                    <span className="glass-button px-3 py-1 rounded-full text-sm font-medium text-primary">
                      Featured
                    </span>
                  </div>
                </div>

                <div className="p-8">
                  <div className="flex items-center justify-between mb-3">
                    <span className="glass-button px-3 py-1 rounded-full text-sm font-medium text-electric-blue">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-2xl text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-white/5 text-muted-foreground rounded-full text-xs font-medium border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-6">
              All <span className="text-gradient-neon">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Browse our complete collection of innovative digital solutions.
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <div className="glass-card rounded-2xl p-2 flex flex-wrap gap-2">
              <Filter className="w-5 h-5 text-muted-foreground my-auto mx-2" />
              {categories.map((category, index) => (
                <motion.button
                  key={category}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.3 }}
                  viewport={{ once: true }}
                  onClick={() => setActiveFilter(category)}
                  className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                    activeFilter === category
                      ? "neon-gradient text-white shadow-lg neon-glow"
                      : "text-muted-foreground hover:bg-white/10 hover-electric"
                  }`}
                >
                  {category}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Portfolio Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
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

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <div className="glass-card p-4 rounded-2xl backdrop-blur-xl">
                      <div className="flex items-center gap-3">
                        <motion.a
                          href={project.liveUrl}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="glass-button p-3 rounded-full text-primary hover-neon"
                        >
                          <ExternalLink className="w-5 h-5" />
                        </motion.a>
                        <motion.a
                          href={project.githubUrl}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="glass-button p-3 rounded-full text-primary hover-neon"
                        >
                          <Github className="w-5 h-5" />
                        </motion.a>
                      </div>
                    </div>
                  </motion.div>

                  {project.featured && (
                    <div className="absolute top-4 left-4">
                      <span className="glass-button px-3 py-1 rounded-full text-sm font-medium text-primary">
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="glass-button px-3 py-1 rounded-full text-sm font-medium text-electric-blue">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-white/5 text-muted-foreground rounded-full text-xs font-medium border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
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
              Ready to Create Your <span className="text-gradient-neon">Masterpiece</span>?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Let's collaborate to bring your vision to life with cutting-edge technology and innovative design.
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
                href="/services"
                className="btn-secondary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold text-lg"
              >
                View Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
