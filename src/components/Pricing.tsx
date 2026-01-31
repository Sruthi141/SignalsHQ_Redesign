import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, Sparkles, ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "For small teams just getting started with automation.",
    price: "$79",
    period: "/month",
    features: [
      "Up to 100 documents/month",
      "Basic AI extraction",
      "Email support",
      "2 team members",
      "Standard dashboards",
      "CSV exports",
    ],
    cta: "Start Free Trial",
    variant: "heroOutline" as const,
    popular: false,
  },
  {
    name: "Growth",
    description: "For growing teams that need advanced automation & insights.",
    price: "$249",
    period: "/month",
    features: [
      "Up to 1,000 documents/month",
      "Advanced AI + validation",
      "Priority support",
      "Up to 15 team members",
      "Custom dashboards",
      "API access",
      "Workflow automation",
      "Integrations",
    ],
    cta: "Start Free Trial",
    variant: "hero" as const,
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For large organizations requiring unlimited scale & support.",
    price: "Custom",
    period: "",
    features: [
      "Unlimited documents",
      "Custom AI models",
      "24/7 dedicated support",
      "Unlimited team members",
      "White-label options",
      "Custom integrations",
      "On-premise deployment",
      "Dedicated success manager",
      "SLA guarantees",
    ],
    cta: "Contact Sales",
    variant: "heroOutline" as const,
    popular: false,
  },
];

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-grid bg-grid-fade opacity-20" />
      <motion.div
        className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-orb-purple opacity-15 blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4 border-primary/50 text-primary">
            <Sparkles className="w-3 h-3 mr-1" />
            Transparent Pricing
          </Badge>
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
            Plans that <span className="text-gradient-primary">grow with you</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Start free, scale when ready. No hidden fees, no surprises.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative"
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10">
                  <Badge className="bg-primary text-primary-foreground px-4 py-1">
                    Most Popular
                  </Badge>
                </div>
              )}
              <Card
                className={`h-full border-gradient ${
                  plan.popular
                    ? "glow-primary border-primary/30"
                    : "border-border/50"
                }`}
              >
                <CardHeader className="pb-4">
                  <CardTitle className="font-display text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-muted-foreground min-h-[48px]">
                    {plan.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Price */}
                  <div className="flex items-baseline gap-1">
                    <span className="font-display text-5xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    <span className="text-muted-foreground">{plan.period}</span>
                  </div>

                  {/* CTA Button */}
                  <Button variant={plan.variant} className="w-full" size="lg" asChild>
                    <a href="https://dashboard.signalshq.io/dashboard">
                      {plan.cta}
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </Button>

                  {/* Features */}
                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <Check className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-muted-foreground text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-muted-foreground text-sm mt-12"
        >
          All plans include a 14-day free trial. No credit card required.
        </motion.p>
      </div>
    </section>
  );
};

export default Pricing;
