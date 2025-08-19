"use client"

import { motion } from "framer-motion"
import { Layers, Rocket, Target, Cpu, Users, Award, Globe, Zap } from "lucide-react"
import { Navbar } from "@/components/navbar"
import Link from "next/link"

export default function AboutPage() {
  const teamMembers = [
    {
      name: "Alex Chen",
      role: "Creative Director",
      image: "/creative-director-headshot.png",
      bio: "Visionary designer with 10+ years crafting digital experiences that push boundaries.",
    },
    {
      name: "Maya Rodriguez",
      role: "Lead Developer",
      image: "/female-developer-headshot.png",
      bio: "Full-stack architect specializing in cutting-edge web technologies and AI integration.",
    },
    {
      name: "Jordan Kim",
      role: "UX Strategist",
      image: "/ux-designer-headshot.png",
      bio: "Human-centered design expert focused on creating intuitive and revolutionary interfaces.",
    },
  ]

  const stats = [
    { number: "150+", label: "Projects Launched" },
    { number: "50+", label: "Happy Clients" },
    { number: "5", label: "Years of Innovation" },
    { number: "∞", label: "Creative Solutions" },
  ]

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="font-display font-black text-5xl md:text-7xl text-foreground mb-6">
              We Are <span className="text-gradient-neon">NEXUS</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              A collective of digital rebels, creative technologists, and innovation architects who believe in pushing
              the boundaries of what's possible.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="card-neon rounded-3xl p-8"
            >
              <h2 className="font-display font-bold text-3xl text-foreground mb-4">Our Genesis</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Born from a shared vision of a digital future unbound by convention, NEXUS emerged as a force for
                change. We believe in the power of disruptive innovation, elegant design, and strategic thinking to
                craft experiences that not only captivate but also revolutionize.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our journey began with a simple question: What if we could create digital experiences that don't just
                meet expectations, but completely redefine them? This philosophy drives everything we do.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { icon: Layers, title: "Synergistic", desc: "We fuse diverse talents into a unified force" },
                { icon: Rocket, title: "Disruptive", desc: "We challenge norms and ignite revolutions" },
                { icon: Target, title: "Impactful", desc: "We engineer solutions that leave a lasting mark" },
                { icon: Cpu, title: "Intelligent", desc: "We harness the power of AI to create the future" },
              ].map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="card-purple p-6 rounded-2xl text-center hover-purple"
                >
                  <value.icon className="w-8 h-8 text-primary mx-auto mb-3" />
                  <h4 className="font-display font-bold text-foreground mb-2">{value.title}</h4>
                  <p className="text-muted-foreground text-sm">{value.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Meet The <span className="text-gradient-neon">Visionaries</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              The brilliant minds behind NEXUS, each bringing unique expertise to create digital magic.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                className="card-neon rounded-2xl p-6 text-center hover-neon"
              >
                <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden bg-gradient-to-br from-primary/20 to-purple-glow/20">
                  <img
                    src={member.image || "/placeholder.svg"}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-display font-bold text-xl text-foreground mb-2">{member.name}</h3>
                <p className="text-primary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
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
              Our <span className="text-gradient-neon">Impact</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Numbers that tell the story of our journey and the trust our clients place in us.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="card-purple rounded-2xl p-8 text-center hover-purple"
              >
                <div className="font-display font-black text-4xl md:text-5xl text-gradient-neon mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 px-4 bg-muted/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="font-display font-black text-4xl md:text-5xl text-foreground mb-6">
                Our <span className="text-gradient-neon">Mission</span>
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed mb-6">
                To revolutionize the digital landscape by creating experiences that don't just serve users, but inspire
                them. We believe in the power of technology to transform businesses and lives.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Every project we undertake is an opportunity to push boundaries, challenge conventions, and create
                something truly extraordinary. We're not just building websites and apps – we're crafting the future.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-6"
            >
              {[
                { icon: Users, title: "Client-Centric", desc: "Your vision drives our innovation" },
                { icon: Award, title: "Excellence", desc: "Quality is never an accident" },
                { icon: Globe, title: "Global Impact", desc: "Creating solutions that scale worldwide" },
                { icon: Zap, title: "Innovation", desc: "Always pushing the envelope" },
              ].map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="card-neon p-6 rounded-xl text-center hover-neon"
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
              Ready to <span className="text-gradient-neon">Revolutionize</span> Your Digital Presence?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Let's collaborate to create something extraordinary that pushes the boundaries of what's possible.
            </p>
            <Link
              href="/contact"
              className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-lg"
            >
              Start Your Journey
              <Rocket className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
