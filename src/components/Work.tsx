"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

const categories = ["All", "Web & Mobile", "Product Design", "DevOps & Cloud", "Data & AI", "Digital Commerce", "Consulting"];

const projects = [
  // --- Web & Mobile ---
  {
    title: "TeamSync Portal",
    category: "Web & Mobile",
    description: "Real-time collaboration platform with Kanban boards, document co-editing, and video conferencing rooms.",
    tags: ["Next.js", "Socket.io", "Redis", "AWS"],
    gradient: "from-[#0ea5e9] to-[#38bdf8]",
    image: "https://images.unsplash.com/photo-1531498860502-7c67cf02f657?w=800&q=80",
  },
  {
    title: "SwiftRide",
    category: "Web & Mobile",
    description: "On-demand ride-sharing platform with real-time GPS tracking, fare estimation, and driver management.",
    tags: ["React Native", "Node.js", "Redis", "Google Maps"],
    gradient: "from-[#f59e0b] to-[#fbbf24]",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&q=80",
  },
  {
    title: "FitTrack Pro",
    category: "Web & Mobile",
    description: "Cross-platform fitness coaching app with AI workout plans, wearable sync, and social challenges.",
    tags: ["Flutter", "Dart", "HealthKit", "Firebase"],
    gradient: "from-[#ef4444] to-[#f97316]",
    image: "https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=800&q=80",
  },

  // --- Product Engineering ---
  {
    title: "EduVerse LMS",
    category: "Product Design",
    description: "Learning management system with AI-powered course recommendations and live virtual classrooms.",
    tags: ["React", "Node.js", "MongoDB", "WebRTC"],
    gradient: "from-[#f59e0b] to-[#fbbf24]",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
  },
  {
    title: "HealthTrack Pro",
    category: "Product Design",
    description: "End-to-end telemedicine platform from discovery sprint to launch with 50K+ active users.",
    tags: ["Figma", "Next.js", "Prisma", "AWS"],
    gradient: "from-[#0ea5e9] to-[#6366f1]",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80",
  },

  // --- DevOps & Cloud ---
  {
    title: "CloudOps Platform",
    category: "DevOps & Cloud",
    description: "Multi-cloud infrastructure management with automated scaling, monitoring, and cost optimization.",
    tags: ["Terraform", "Kubernetes", "AWS", "Prometheus"],
    gradient: "from-[#06b6d4] to-[#22d3ee]",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80",
  },
  {
    title: "DeployPilot CI/CD",
    category: "DevOps & Cloud",
    description: "Zero-downtime deployment pipeline with canary releases, rollback automation, and performance gates.",
    tags: ["GitHub Actions", "Docker", "ArgoCD", "K8s"],
    gradient: "from-[#a78bfa] to-[#7c3aed]",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
  },

  // --- Data & AI ---
  {
    title: "HealthAI Dashboard",
    category: "Data & AI",
    description: "Clinical data management platform with AI diagnostics and real-time patient monitoring for hospitals.",
    tags: ["Python", "TensorFlow", "React", "FHIR"],
    gradient: "from-[#8b5cf6] to-[#a78bfa]",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80",
  },
  {
    title: "VisionSense QA",
    category: "Data & AI",
    description: "Computer vision pipeline for manufacturing quality assurance — detects defects with 99.7% accuracy.",
    tags: ["PyTorch", "OpenCV", "FastAPI", "Edge"],
    gradient: "from-[#7c6ef0] to-[#b4a8ff]",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
  },
  {
    title: "LegalMind Agent",
    category: "Data & AI",
    description: "Agentic RAG system for law firms — reviews contracts and flags risk clauses in seconds.",
    tags: ["LangChain", "OpenAI", "Pinecone", "Next.js"],
    gradient: "from-[#64748b] to-[#475569]",
    image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&q=80",
  },
  {
    title: "InsightHub BI",
    category: "Data & AI",
    description: "Business intelligence platform with drag-and-drop dashboard builder and automated anomaly detection.",
    tags: ["React", "D3.js", "Python", "Snowflake"],
    gradient: "from-[#10b981] to-[#34d399]",
    image: "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80",
  },

  // --- E-Commerce ---
  {
    title: "LuxeMarket",
    category: "Digital Commerce",
    description: "Premium headless commerce platform with 3D product visualization and AI-powered recommendations.",
    tags: ["Next.js", "Stripe", "Three.js", "Sanity"],
    gradient: "from-[#f59e0b] to-[#ef4444]",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80",
  },
  {
    title: "FreshBox Grocery",
    category: "Digital Commerce",
    description: "Grocery delivery platform with smart inventory, subscription boxes, and same-day fulfillment.",
    tags: ["Next.js", "Prisma", "Stripe", "Redis"],
    gradient: "from-[#10b981] to-[#059669]",
    image: "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=800&q=80",
  },

  // --- Consulting ---
  {
    title: "FinTech Modernization",
    category: "Consulting",
    description: "Architecture review and digital transformation strategy for a legacy banking system serving 2M+ users.",
    tags: ["Architecture", "Microservices", "Cloud Migration"],
    gradient: "from-[#64748b] to-[#94a3b8]",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
  },
  {
    title: "AI Readiness Audit",
    category: "Consulting",
    description: "CTO-as-a-Service engagement — assessed AI maturity, built roadmap, and hired ML team for Series B startup.",
    tags: ["Strategy", "AI Assessment", "Team Building"],
    gradient: "from-[#f97316] to-[#fb923c]",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
  },
];

export default function Work() {
  const [activeFilter, setActiveFilter] = useState("Web & Mobile");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="work" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-accent text-sm font-medium tracking-widest uppercase mb-4 block">
            Case Studies
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Selected <span className="gradient-text">Work</span>
          </h2>
          <p className="text-muted text-base md:text-lg max-w-2xl mx-auto">
            Real projects. Real impact. Each one crafted with startup speed and enterprise quality.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                activeFilter === cat
                  ? "bg-accent text-white shadow-[0_0_20px_rgba(124,110,240,0.2)]"
                  : "bg-surface border border-border-color text-muted hover:text-foreground hover:border-accent/30"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-2xl overflow-hidden border border-border-color hover:border-accent/30 transition-all duration-500 card-lift cursor-pointer"
            >
              <div className="relative h-56 overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-80`} />
                <img
                  src={project.image}
                  alt={project.title}
                  className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-transparent to-transparent" />

                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
                    <ArrowUpRight size={22} className="text-white" />
                  </div>
                </div>

                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/40 backdrop-blur-sm text-white text-xs font-medium border border-white/10">
                  {project.category}
                </div>
              </div>

              <div className="p-6 bg-surface">
                <h3 className="text-lg font-semibold mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-4">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-md bg-background border border-border-color text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
