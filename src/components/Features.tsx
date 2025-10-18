import { motion } from "motion/react";
import {
  Lightbulb,
  Zap,
  Calendar,
  BarChart,
  Repeat,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Smart suggestions",
    description:
      "AI suggests task descriptions, acceptance criteria, and next actions to reduce planning time.",
  },
  {
    icon: Zap,
    title: "Auto-prioritization",
    description:
      "Automatically rank and surface high-impact issues using historical data and team signals.",
  },
  {
    icon: Calendar,
    title: "Sprint planning",
    description:
      "Create balanced sprints with AI-assisted estimates and capacity planning.",
  },
  {
    icon: BarChart,
    title: "Insights & analytics",
    description:
      "Get actionable analytics on velocity, bottlenecks, and delivery risk powered by ML.",
  },
  {
    icon: Repeat,
    title: "Automation",
    description:
      "Automate repetitive workflows: transitions, labeling, and notifications with simple rules or AI-driven triggers.",
  },
  {
    icon: Shield,
    title: "Enterprise-grade security",
    description:
      "Role-based access, audit logs, and data controls keep your project secure and compliant.",
  },
];

export function Features() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-24 lg:px-8">
      <div className="text-center mb-16">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl mb-4"
          style={{ fontWeight: 600 }}
        >
          AI-powered project management
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          viewport={{ once: true }}
          className="text-lg text-muted-foreground max-w-2xl mx-auto"
        >
          From planning to delivery — features that help teams ship reliably and
          faster.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            viewport={{ once: true }}
            className="group p-6 rounded-xl border border-border bg-card hover:shadow-lg hover:border-primary/20 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-lg bg-primary/5 flex items-center justify-center mb-4 group-hover:bg-primary/10 transition-colors">
              <feature.icon className="w-6 h-6 text-primary" />
            </div>
            <h3 className="mb-2" style={{ fontWeight: 600 }}>
              {feature.title}
            </h3>
            <p className="text-muted-foreground">{feature.description}</p>
          </motion.div>
        ))}
      </div>

      {/* Final CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="mt-24 text-center"
      >
        <div className="inline-flex flex-col items-center gap-6 p-12 rounded-2xl bg-gradient-to-b from-muted/50 to-background border border-border">
          <h3 className="text-3xl" style={{ fontWeight: 600 }}>
            Ready to run your next sprint?
          </h3>
          <p className="text-muted-foreground max-w-md">
            Try the AI assistant to auto-create tasks, estimates, and a
            prioritized backlog in seconds.
          </p>
          <button className="px-8 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">
            Try AI Assistant
          </button>
        </div>
      </motion.div>
    </div>
  );
}
