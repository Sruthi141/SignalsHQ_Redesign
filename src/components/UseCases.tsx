import { motion } from "framer-motion";
import { Zap, PieChart, Bell, GitMerge } from "lucide-react";

const useCases = [
  {
    icon: Zap,
    title: "Instant Document Processing",
    description: "Upload invoices, receipts, or statements and watch AI extract key data instantly.",
  },
  {
    icon: PieChart,
    title: "Visual Budget Tracking",
    description: "Monitor spend across departments with interactive charts and real-time alerts.",
  },
  {
    icon: Bell,
    title: "Proactive Risk Alerts",
    description: "Get notified before issues escalate with intelligent anomaly detection.",
  },
  {
    icon: GitMerge,
    title: "Seamless Integrations",
    description: "Connect to your existing tools — ERP, CRM, banking, and more in minutes.",
  },
];

const UseCases = () => {
  return (
    <section id="usecases" className="py-24 bg-muted/20 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-orb-amber opacity-15 blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Solutions
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-bold">
            Built for <span className="text-gradient-primary">real-world</span> finance challenges
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {useCases.map((useCase, index) => (
            <motion.div
              key={useCase.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="border-gradient p-6 h-full hover:glow-card transition-all duration-500">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                  <useCase.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display text-xl font-semibold mb-3">
                  {useCase.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;
