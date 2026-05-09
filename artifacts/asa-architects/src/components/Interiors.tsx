import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import int1 from "@assets/Screenshot_20260509-181954_Maps_1778331696378.jpg";
import int2 from "@assets/Screenshot_20260509-181854_Maps_1778331696478.jpg";
import int3 from "@assets/Screenshot_20260509-181814_Maps_1778331696613.jpg";

const interiors = [
  { img: int1, title: "Luxury Suite", desc: "Hotel-grade residential bedroom" },
  { img: int2, title: "Corridor Design", desc: "Premium hospitality corridor" },
  { img: int3, title: "Spa Bathroom", desc: "Marble & wood luxury bathroom" },
  { img: int1, title: "Living Spaces", desc: "Contemporary luxury interiors" },
  { img: int2, title: "Corridor Flow", desc: "Seamless luxury transitions" },
  { img: int3, title: "Wet Zone Design", desc: "Premium sanitary spaces" },
];

export default function Interiors() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-32 overflow-hidden bg-[#06060a]" data-testid="interiors-section">
      <div className="px-6 max-w-7xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center gap-4"
        >
          <div className="h-[1px] w-10 bg-primary" />
          <span className="text-[10px] tracking-[0.35em] text-primary uppercase">Interior Design</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-serif text-5xl md:text-6xl text-foreground font-light"
        >
          Spaces That <span className="italic text-primary">Breathe</span>
        </motion.h2>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative"
      >
        <div className="flex gap-6 animate-marquee" style={{ width: "200%" }}>
          {[...interiors, ...interiors].map((item, i) => (
            <div
              key={i}
              className="relative flex-none w-80 md:w-96 h-80 overflow-hidden group cursor-pointer rounded-sm"
              data-testid={`interior-card-${i}`}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-5 glass-dark opacity-0 group-hover:opacity-100 transition-all duration-400">
                <h3 className="font-serif text-lg text-foreground font-light">{item.title}</h3>
                <p className="text-[10px] tracking-[0.15em] text-muted-foreground mt-1 uppercase">{item.desc}</p>
              </div>

              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                <span className="text-[8px] tracking-[0.2em] text-primary uppercase bg-black/60 px-3 py-1">
                  Interior
                </span>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
