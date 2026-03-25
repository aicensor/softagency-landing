"use client";

import { motion } from "framer-motion";
import {
  Landmark,
  GraduationCap,
  Truck,
  UtensilsCrossed,
  HeartPulse,
  ShoppingCart,
  Users,
  Dumbbell,
  Plane,
} from "lucide-react";

const industries = [
  {
    icon: Landmark,
    title: "BFSI",
    description: "Banking, financial services, and insurance solutions with secure, compliant architectures.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description: "E-learning platforms, LMS, and EdTech tools that transform how people learn.",
  },
  {
    icon: Truck,
    title: "Logistics",
    description: "Supply chain management, fleet tracking, and warehouse automation systems.",
  },
  {
    icon: UtensilsCrossed,
    title: "Food & Beverages",
    description: "Ordering platforms, delivery apps, and restaurant management solutions.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    description: "HIPAA-compliant telemedicine, EHR systems, and health monitoring platforms.",
  },
  {
    icon: ShoppingCart,
    title: "Retail & E-commerce",
    description: "Custom storefronts, marketplace platforms, and omnichannel commerce solutions.",
  },
  {
    icon: Users,
    title: "Social Networking",
    description: "Community platforms, messaging apps, and social engagement tools at scale.",
  },
  {
    icon: Dumbbell,
    title: "Sports & Fitness",
    description: "Coaching apps, wearable integrations, and sports analytics dashboards.",
  },
  {
    icon: Plane,
    title: "Travel & Hospitality",
    description: "Booking engines, property management, and travel experience platforms.",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border-color bg-surface/50 backdrop-blur-sm mb-6">
            <span className="text-accent text-xs">✦</span>
            <span className="text-sm font-medium text-foreground">
              Industries we serve
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Customizable solutions for every{" "}
            <span className="gradient-text">industry</span>
          </h2>
          <p className="text-muted text-base md:text-lg max-w-2xl leading-relaxed">
            We bring deep domain expertise across diverse sectors, delivering
            tailored technology solutions that address your industry&apos;s unique
            challenges.
          </p>
        </motion.div>

        {/* Industries grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative bg-surface rounded-2xl border border-border-color p-6 hover:border-accent/40 transition-all duration-300 hover:shadow-[0_0_30px_rgba(124,110,240,0.08)] cursor-default"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                <industry.icon
                  size={22}
                  className="text-accent"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="text-base font-bold mb-2">{industry.title}</h3>
              <p className="text-muted text-sm leading-relaxed">
                {industry.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
