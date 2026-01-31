import { motion } from "framer-motion";
import { Timer, Rocket, Heart } from "lucide-react";

const stats = [
  {
    value: "80%",
    unit: "",
    label: "Faster Reporting",
    icon: Timer,
    description: "Slash manual data entry time",
  },
  {
    value: "3X",
    unit: "",
    label: "Productivity Boost",
    icon: Rocket,
    description: "Focus on strategy, not spreadsheets",
  },
  {
    value: "98%",
    unit: "",
    label: "Customer Satisfaction",
    icon: Heart,
    description: "Teams love our intuitive platform",
  },
];

const Stats = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-muted/20 to-background" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
            Transform your finance operations with{" "}
            <span className="text-gradient-primary">intelligent automation</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Join thousands of teams that have streamlined their financial workflows
            and unlocked new levels of efficiency.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="border-gradient p-8 h-full hover:glow-card transition-all duration-500">
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                    <stat.icon className="w-6 h-6 text-primary" />
                  </div>
                  
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="font-display text-5xl md:text-6xl font-bold text-gradient-primary">
                      {stat.value}
                    </span>
                    <span className="text-2xl font-semibold text-primary">{stat.unit}</span>
                  </div>
                  
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-muted-foreground">
                    {stat.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
