import { motion } from "framer-motion";
import { Shield, Lock, Eye, FileCheck, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const securityFeatures = [
  {
    icon: Lock,
    title: "Bank-Grade Encryption",
    description: "AES-256 encryption in transit & at rest",
  },
  {
    icon: Shield,
    title: "SOC 2 Type II Certified",
    description: "Enterprise-grade security standards",
  },
  {
    icon: Eye,
    title: "Continuous Monitoring",
    description: "24/7 threat detection & response",
  },
  {
    icon: FileCheck,
    title: "Granular Permissions",
    description: "Role-based access & SSO support",
  },
];

const Security = () => {
  return (
    <section id="security" className="py-24 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />
      
      {/* Decorative orbs */}
      <div className="absolute left-1/4 top-1/2 w-[400px] h-[400px] bg-orb-purple opacity-15 blur-3xl" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
              Your Data is Safe.{" "}
              <span className="text-gradient-primary">Always.</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Built with enterprise security from day one. Your financial data deserves nothing less.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="border-gradient p-8 md:p-12"
          >
            <div className="grid sm:grid-cols-2 gap-8">
              {securityFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-start gap-4 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8 pt-8 border-t border-border/50 flex justify-center"
            >
              <Button variant="heroOutline" asChild>
                <a href="#">
                  Learn More About Security
                  <ArrowRight className="w-4 h-4 ml-1" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Security;
