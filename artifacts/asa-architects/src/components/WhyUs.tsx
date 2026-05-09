import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  {
    title: "Modern Architecture Approach",
    desc: "Precision meets artistry in every structural detail. We don't just follow trends — we create forms that define the architectural language of a generation.",
  },
  {
    title: "Premium Design Thinking",
    desc: "Spaces designed for how you actually live, work, and feel. Every decision is informed by deep client empathy and design intelligence.",
  },
  {
    title: "Timeless Luxury",
    desc: "Materials and forms selected to endure decades with grace. We reject the ephemeral and embrace the enduring — quality that outlasts fashion.",
  },
  {
    title: "Client-Focused Execution",
    desc: "Transparent process from concept to completion. You are involved at every milestone — no surprises, no compromises on your vision.",
  },
];

export default function WhyUs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-background relative overflow-hidden" data-testid="whyus-section">
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="absolute border-l border-primary"
            style={{
              left: `${(i / 12) * 100}%`,
              top: 0,
              bottom: 0,
              opacity: i % 2 === 0 ? 1 : 0.4,
            }}
          />
        ))}
      </div>
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="mb-6 flex items-center gap-4"
            >
              <div className="h-[1px] w-10 bg-primary" />
              <span className="text-[10px] tracking-[0.35em] text-primary uppercase">Why Choose Us</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground font-light leading-tight"
            >
              Why Architects
              <br />
              Choose
              <br />
              <span className="text-primary italic">Abhishek Salunke</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.3 }}
              className="mt-8 text-muted-foreground leading-relaxed"
            >
              With over 100 completed projects across Aurangabad and Maharashtra, we've earned the trust 
              of clients who demand more than a building — they demand a legacy.
            </motion.p>
          </div>

          <div className="space-y-0">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.12 }}
                className="group border-b border-border/50 py-8 hover:border-primary/40 transition-colors duration-300 cursor-default"
              >
                <div className="flex gap-5 items-start">
                  <div className="flex-none mt-1.5">
                    <motion.div
                      className="w-5 h-5 border border-primary/60 flex items-center justify-center group-hover:bg-primary/10 transition-all duration-300"
                    >
                      <svg className="w-2.5 h-2.5 text-primary" fill="none" viewBox="0 0 10 10" stroke="currentColor" strokeWidth="1.5">
                        <path d="M1 5L4 8L9 2" />
                      </svg>
                    </motion.div>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-foreground font-light mb-2 group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
