import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const stats = [
  { value: 100, suffix: "+", label: "Projects Completed" },
  { value: 98, suffix: "+", label: "Happy Clients" },
  { value: 4.8, suffix: "", label: "Star Rating" },
  { value: 15, suffix: "+", label: "Years Experience" },
];

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Number(start.toFixed(1)));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-serif text-5xl md:text-6xl text-primary font-light">
      {typeof value === "number" && !Number.isInteger(value) ? count.toFixed(1) : Math.floor(count)}
      {suffix}
    </span>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="relative py-32 px-6 overflow-hidden bg-background" data-testid="about-section">
      <div className="absolute inset-0 pointer-events-none select-none flex items-center justify-center">
        <span className="font-serif text-[15vw] tracking-[0.2em] text-foreground/[0.025] uppercase font-light whitespace-nowrap">
          Since 2009
        </span>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-16 flex items-center gap-4"
        >
          <div className="h-[1px] w-10 bg-primary" />
          <span className="text-[10px] tracking-[0.35em] text-primary uppercase">About the Studio</span>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.1 }}
              className="font-serif text-5xl md:text-6xl text-foreground font-light leading-tight mb-8"
            >
              Where Vision
              <br />
              <span className="text-primary italic">Meets Structure</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.25 }}
              className="text-muted-foreground leading-relaxed mb-6 text-base"
            >
              Abhishek Salunke Architects & Designers is Aurangabad's premier architecture and interior design studio. 
              Founded on the belief that great spaces transform how people live and work, we craft environments that 
              balance precision with warmth, modernity with timelessness.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.35 }}
              className="text-muted-foreground leading-relaxed text-base"
            >
              From luxury residences to landmark commercial spaces, every project is a dialogue between 
              client aspiration and architectural excellence. Our studio brings together deep technical 
              knowledge and an uncompromising design sensibility — the hallmarks of work that endures.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: 0.45 }}
              className="mt-10 flex items-center gap-4"
            >
              <button
                data-testid="btn-about-contact"
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-7 py-3 border border-primary/50 text-primary text-xs tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Work With Us
              </button>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.15 + i * 0.1 }}
                className="glass p-8 relative overflow-hidden group"
              >
                <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary/50 to-transparent" />
                <Counter value={stat.value} suffix={stat.suffix} />
                <p className="mt-2 text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
