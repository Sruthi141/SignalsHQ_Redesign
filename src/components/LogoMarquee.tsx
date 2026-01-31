import { motion } from "framer-motion";

const logos = [
  "Vertex Capital",
  "Bluewave",
  "Orion Finance",
  "Stellar",
  "Nova Consulting",
  "Quantum Co.",
  "Fusion Advisory",
  "Prism Financial",
];

const LogoMarquee = () => {
  return (
    <section className="py-16 border-y border-border/30 bg-muted/20 overflow-hidden">
      <div className="container mx-auto px-6 mb-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center text-muted-foreground text-sm font-medium uppercase tracking-wider"
        >
          Trusted by industry leaders
        </motion.p>
      </div>
      
      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        {/* Scrolling logos */}
        <div className="flex animate-marquee">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 mx-12 flex items-center justify-center"
            >
              <span className="text-xl font-display font-semibold text-muted-foreground/60 hover:text-muted-foreground transition-colors whitespace-nowrap">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LogoMarquee;
