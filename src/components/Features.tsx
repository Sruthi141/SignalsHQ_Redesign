import { motion } from "framer-motion";
import { Brain, BarChart3, Workflow, Shield, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    id: "intelligence",
    badge: "AI Engine",
    title: "Smart data extraction in seconds.",
    description: "Automatically parse and categorize financial documents.",
    points: [
      "Invoice & receipt recognition",
      "Multi-currency support across 150+ countries",
    ],
    icon: Brain,
    cta: { label: "Get Started", href: "https://dashboard.signalshq.io/" },
    size: "large",
  },
  {
    id: "analytics",
    badge: "Analytics",
    title: "Real-time Financial Dashboards.",
    description: "Visualize your data. Make smarter decisions.",
    points: [
      "Custom KPI tracking",
      "Automated monthly reports",
    ],
    icon: BarChart3,
    cta: { label: "See Demo", href: "https://cal.com/gaurav-pansari/explore" },
    size: "medium",
  },
  {
    id: "workflow",
    badge: "Automation",
    title: "Workflows That Work for You.",
    description: "Eliminate manual tasks and reduce errors.",
    points: [
      "Approval routing",
      "Audit trail logging",
      "Custom triggers",
    ],
    icon: Workflow,
    cta: { label: "Coming Soon", href: "#" },
    comingSoon: true,
    size: "medium",
  },
  {
    id: "compliance",
    badge: "Compliance",
    title: "Stay Compliant. Stay Ahead.",
    description: "Built-in regulatory checks and balances.",
    points: [
      "GDPR & SOX ready",
      "Automated compliance reports",
      "Risk flagging in real-time",
    ],
    icon: Shield,
    cta: { label: "Coming Soon", href: "#" },
    comingSoon: true,
    size: "large",
  },
];

const Features = () => {
  return (
    <section id="features" className="py-24 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Platform
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Everything Finance Teams{" "}
            <span className="text-gradient-primary">Dream Of</span>
          </h2>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`border-gradient group hover:glow-card transition-all duration-500 ${
                feature.size === "large" ? "md:col-span-1" : ""
              }`}
            >
              <div className="p-8 h-full flex flex-col">
                {/* Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-medium uppercase tracking-wider">
                    {feature.badge}
                  </span>
                  {feature.comingSoon && (
                    <span className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">
                      Coming Soon
                    </span>
                  )}
                </div>

                {/* Icon */}
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Content */}
                <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground mb-6">{feature.description}</p>

                {/* Points */}
                <ul className="space-y-3 mb-8 flex-grow">
                  {feature.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                      </div>
                      <span className="text-foreground/80">{point}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  variant={feature.comingSoon ? "glass" : "hero"}
                  className="w-fit group/btn"
                  disabled={feature.comingSoon}
                  asChild={!feature.comingSoon}
                >
                  {feature.comingSoon ? (
                    <span>{feature.cta.label}</span>
                  ) : (
                    <a href={feature.cta.href}>
                      {feature.cta.label}
                      <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  )}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
