"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  Code,
  Layout,
  Server,
  Users,
  Search,
  Megaphone,
  ClipboardList,
  UserCheck,
  MessageSquare,
  MapPin,
  Clock,
  Globe,
  Mail,
  ChevronRight,
  CheckCircle,
  XCircle,
} from "lucide-react";

const hiringStatuses = [
  {
    status: "Actively Hiring",
    color: "bg-green-500",
    roles: ["Talent & Operations Coordinator", "Client-Facing Technical Lead"],
  },
  {
    status: "Expansion Roles",
    color: "bg-accent",
    roles: [
      "Full-Stack Web Developer",
      "Software Engineer",
      "Frontend Engineer",
      "Backend Engineer",
      "Technical Interview Specialist",
      "Recruiter / Talent Sourcer",
      "Social Media / Outreach Marketer",
    ],
  },
  {
    status: "Pipeline Building",
    color: "bg-yellow-500",
    roles: ["Delivery Coordinator"],
  },
];

const coreRoles = [
  {
    icon: UserCheck,
    title: "Talent & Operations Coordinator",
    tags: ["Remote", "Part-time to Full-time", "Americas timezone"],
    responsibilities: [
      "Source senior engineering candidates across platforms",
      "Conduct initial screens and manage full pipeline",
    ],
    requirements: [
      "2+ years recruitment/operations experience",
      "Web development knowledge",
      "Strong English communication",
      "Self-directed work style",
    ],
  },
  {
    icon: MessageSquare,
    title: "Client-Facing Technical Lead",
    tags: ["Remote", "Project-based", "Americas / Europe"],
    responsibilities: [
      "Lead technical discovery and scoping",
      "Represent capabilities and translate requirements",
    ],
    requirements: [
      "4+ years full-stack experience",
      "Non-technical communication skills",
      "Architectural decision-making",
      "Proven shipping experience",
    ],
  },
];

const engineeringRoles = [
  {
    icon: Code,
    title: "Full-Stack Web Developer",
    description:
      "End-to-end builds using React, Next.js, Node, TypeScript.",
  },
  {
    icon: Briefcase,
    title: "Software Engineer",
    description:
      "Backend, integrations, systems work with adaptable, production-focused mindset.",
  },
  {
    icon: Layout,
    title: "Frontend Engineer",
    description:
      "Component systems, React, TypeScript performance optimization.",
  },
  {
    icon: Server,
    title: "Backend Engineer",
    description: "API design, data modeling, Python or Node expertise.",
  },
];

const opsRoles = [
  {
    icon: Search,
    title: "Technical Interview Specialist",
    description: "Run client conversations, assess scope.",
  },
  {
    icon: Users,
    title: "Recruiter / Talent Sourcer",
    description: "Build engineering candidate pipelines.",
  },
  {
    icon: Megaphone,
    title: "Social Media / Outreach Marketer",
    description: "LinkedIn and developer community presence.",
  },
  {
    icon: ClipboardList,
    title: "Delivery Coordinator",
    description: "Manage project timelines and handoffs.",
  },
];

const thriveTraits = [
  "Shipped production systems",
  "Own problems end-to-end",
  "Communicate clearly in writing",
  "Accept constructive feedback",
  "Prefer hard ownership over comfort",
  "Read error logs independently",
];

const notFitTraits = [
  "Need daily structure provided",
  "Treat code review as checkbox",
  "Go quiet when challenged",
  "Seek low-effort remote work",
  "Separate code from responsibility",
  "Prioritize appearance over utility",
];

const processSteps = [
  { step: "1", label: "Application" },
  { step: "2", label: "Evaluation (10-15 min)" },
  { step: "3", label: "Review & Screening" },
  { step: "4", label: "Interview" },
  { step: "5", label: "Decision & Onboarding" },
];

export default function OpenRoles() {
  return (
    <section id="open-roles" className="py-24 relative">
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
              Join our team
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Open <span className="gradient-text">Roles</span>
          </h2>
          <p className="text-muted text-base md:text-lg max-w-2xl leading-relaxed">
            We expand slowly and maintain long-term team relationships. If you
            thrive on ownership, production systems, and clear communication —
            we want to hear from you.
          </p>
        </motion.div>

        {/* Hiring Pipeline Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-3 gap-5 mb-20"
        >
          {hiringStatuses.map((group) => (
            <div
              key={group.status}
              className="bg-surface rounded-2xl border border-border-color p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${group.color}`}
                />
                <h3 className="text-base font-bold">{group.status}</h3>
                <span className="text-muted text-sm ml-auto">
                  {group.roles.length}
                </span>
              </div>
              <ul className="space-y-2">
                {group.roles.map((role) => (
                  <li
                    key={role}
                    className="text-muted text-sm flex items-center gap-2"
                  >
                    <ChevronRight size={14} className="text-accent shrink-0" />
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Core Roles - Detailed */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold mb-8"
          >
            Core Open Roles
          </motion.h3>
          <div className="grid md:grid-cols-2 gap-6">
            {coreRoles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-surface rounded-2xl border border-border-color p-8 hover:border-accent/40 transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                    <role.icon size={22} className="text-accent" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-2">{role.title}</h4>
                    <div className="flex flex-wrap gap-2">
                      {role.tags.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1.5 text-xs text-muted bg-background px-3 py-1 rounded-full border border-border-color"
                        >
                          {tag.includes("Remote") && <MapPin size={12} />}
                          {tag.includes("time") && <Clock size={12} />}
                          {(tag.includes("Americas") || tag.includes("Europe")) && <Globe size={12} />}
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="text-sm font-medium text-foreground mb-2">
                    Responsibilities
                  </p>
                  <ul className="space-y-1.5">
                    {role.responsibilities.map((r) => (
                      <li key={r} className="text-muted text-sm flex items-start gap-2">
                        <ChevronRight size={14} className="text-accent mt-0.5 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-sm font-medium text-foreground mb-2">
                    Requirements
                  </p>
                  <ul className="space-y-1.5">
                    {role.requirements.map((r) => (
                      <li key={r} className="text-muted text-sm flex items-start gap-2">
                        <ChevronRight size={14} className="text-accent mt-0.5 shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Engineering Roles */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold mb-8"
          >
            Expansion Engineering Roles
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {engineeringRoles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group bg-surface rounded-2xl border border-border-color p-6 hover:border-accent/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                  <role.icon size={22} className="text-accent" strokeWidth={1.5} />
                </div>
                <h4 className="text-base font-bold mb-2">{role.title}</h4>
                <p className="text-muted text-sm leading-relaxed">
                  {role.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Operations & Growth Roles */}
        <div className="mb-20">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl font-bold mb-8"
          >
            Operations &amp; Growth Roles
          </motion.h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {opsRoles.map((role, i) => (
              <motion.div
                key={role.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="group bg-surface rounded-2xl border border-border-color p-6 hover:border-accent/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors duration-300">
                  <role.icon size={22} className="text-accent" strokeWidth={1.5} />
                </div>
                <h4 className="text-base font-bold mb-2">{role.title}</h4>
                <p className="text-muted text-sm leading-relaxed">
                  {role.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Culture Fit */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="grid md:grid-cols-2 gap-6 mb-20"
        >
          <div className="bg-surface rounded-2xl border border-border-color p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <CheckCircle size={22} className="text-green-500" />
              You&apos;ll thrive here if you
            </h3>
            <ul className="space-y-3">
              {thriveTraits.map((trait) => (
                <li key={trait} className="text-muted text-sm flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                  {trait}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-surface rounded-2xl border border-border-color p-8">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
              <XCircle size={22} className="text-red-400" />
              Probably not a fit if you
            </h3>
            <ul className="space-y-3">
              {notFitTraits.map((trait) => (
                <li key={trait} className="text-muted text-sm flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                  {trait}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Hiring Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold mb-8">Hiring Process</h3>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-0">
            {processSteps.map((s, i) => (
              <div key={s.step} className="flex items-center gap-4 md:gap-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center text-accent font-bold text-sm">
                    {s.step}
                  </div>
                  <span className="text-sm font-medium whitespace-nowrap">
                    {s.label}
                  </span>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden md:block w-12 h-px bg-border-color mx-4" />
                )}
              </div>
            ))}
          </div>
          <p className="text-muted text-sm mt-4">
            Timeline: 2–3 weeks total.
          </p>
        </motion.div>

        {/* Compensation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h3 className="text-2xl font-bold mb-6">Compensation</h3>
          <div className="grid sm:grid-cols-3 gap-5">
            {[
              { label: "Client-facing work", range: "$20 – $25 / hour" },
              { label: "Project support role", range: "$1,000 – $2,000" },
              { label: "Project leadership", range: "$3,000 – $4,000" },
            ].map((comp) => (
              <div
                key={comp.label}
                className="bg-surface rounded-2xl border border-border-color p-6 text-center"
              >
                <p className="text-muted text-sm mb-2">{comp.label}</p>
                <p className="text-xl font-bold gradient-text">{comp.range}</p>
              </div>
            ))}
          </div>
          <p className="text-muted text-sm mt-4">
            Operations roles based on scope, hours, and pipeline expansion.
          </p>
        </motion.div>

        {/* Apply Form */}
        <motion.div
          id="apply"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6 }}
          className="bg-surface rounded-2xl border border-border-color p-8 md:p-10"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold mb-3">
              Think you are a <span className="gradient-text">fit</span>?
            </h3>
            <p className="text-muted text-base mb-10">
              Fill this out clearly. Tell us about work you are proud of. We
              read every application and respond within one week.
            </p>

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <input
                    type="text"
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Phone Number <span className="text-muted text-xs">(optional)</span>
                  </label>
                  <input
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Country</label>
                  <input
                    type="text"
                    placeholder="Your country"
                    className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">Timezone</label>
                  <input
                    type="text"
                    placeholder="e.g. EST, PST, GMT+5"
                    className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Role You Are Applying For</label>
                  <select className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground focus:outline-none focus:border-accent/50 transition-colors appearance-none">
                    <option value="">Select a role</option>
                    <option>Talent &amp; Operations Coordinator</option>
                    <option>Client-Facing Technical Lead</option>
                    <option>Full-Stack Web Developer</option>
                    <option>Software Engineer</option>
                    <option>Frontend Engineer</option>
                    <option>Backend Engineer</option>
                    <option>Technical Interview Specialist</option>
                    <option>Recruiter / Talent Sourcer</option>
                    <option>Social Media / Outreach Marketer</option>
                    <option>Delivery Coordinator</option>
                    <option>Other / Future Role</option>
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-5">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Portfolio URL <span className="text-muted text-xs">(optional)</span>
                  </label>
                  <input
                    type="url"
                    placeholder="https://yoursite.com"
                    className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    LinkedIn <span className="text-muted text-xs">(optional)</span>
                  </label>
                  <input
                    type="url"
                    placeholder="linkedin.com/in/you"
                    className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    GitHub <span className="text-muted text-xs">(optional)</span>
                  </label>
                  <input
                    type="url"
                    placeholder="github.com/you"
                    className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Tell us about work you are proud of
                </label>
                <textarea
                  rows={5}
                  placeholder="Describe projects you've shipped, challenges you've solved, or anything that shows how you work..."
                  className="w-full px-4 py-3 bg-background border border-border-color rounded-lg text-sm text-foreground placeholder:text-muted/50 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-accent text-white font-medium rounded-lg hover:bg-accent/90 transition-all duration-300 hover:shadow-[0_0_30px_rgba(108,92,231,0.3)]"
              >
                Submit Application
              </button>
            </form>

            <p className="text-muted text-sm mt-6">
              After applying, you&apos;ll receive a short role-based evaluation by email.
            </p>
            <p className="text-muted text-sm mt-2">
              Prefer to reach out directly?{" "}
              <a
                href="mailto:manager@simplexwork.com"
                className="text-accent hover:underline"
              >
                manager@simplexwork.com
              </a>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
