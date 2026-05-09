import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "Abhishek and his team transformed our family home into something we couldn't have imagined. The attention to detail is extraordinary — every corner speaks a language of refined luxury.",
    name: "Rajesh Chavan",
    location: "Aurangabad",
    stars: 5,
  },
  {
    quote: "From the initial concept to the final handover, the process was flawless. Our commercial space has received countless compliments and is now the flagship project in the city.",
    name: "Priya Kulkarni",
    location: "Aurangabad",
    stars: 5,
  },
  {
    quote: "The 3D elevations were stunning, but what impressed us most was how accurately the final building matched the vision. Truly a studio of extraordinary craft and integrity.",
    name: "Suresh Sharma",
    location: "Aurangabad",
    stars: 5,
  },
];

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-[#06060a] relative overflow-hidden" data-testid="testimonials-section">
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center gap-4"
        >
          <div className="h-[1px] w-10 bg-primary" />
          <span className="text-[10px] tracking-[0.35em] text-primary uppercase">Client Stories</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-serif text-5xl md:text-6xl text-foreground font-light mb-16"
        >
          What Clients Say
        </motion.h2>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease: [0.33, 1, 0.68, 1] }}
              className="glass p-10 md:p-16 relative overflow-hidden"
              data-testid={`testimonial-${active}`}
            >
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary/60 to-transparent" />
              <div className="absolute -top-4 -left-2 font-serif text-[10rem] text-primary/10 leading-none select-none pointer-events-none">
                &ldquo;
              </div>

              <div className="flex gap-1 mb-8 relative z-10">
                {Array.from({ length: testimonials[active].stars }).map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="font-serif text-xl md:text-2xl text-foreground font-light italic leading-relaxed mb-10 relative z-10">
                {testimonials[active].quote}
              </p>

              <div className="flex items-center gap-4 relative z-10">
                <div className="w-10 h-[1px] bg-primary" />
                <div>
                  <p className="text-foreground font-medium tracking-wide text-sm">{testimonials[active].name}</p>
                  <p className="text-[10px] tracking-[0.2em] text-muted-foreground uppercase mt-0.5">
                    {testimonials[active].location}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-3 mt-8 justify-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                data-testid={`testimonial-dot-${i}`}
                onClick={() => setActive(i)}
                className={`transition-all duration-300 ${
                  i === active ? "w-8 h-[2px] bg-primary" : "w-3 h-[2px] bg-border hover:bg-primary/50"
                }`}
              />
            ))}
          </div>

          <div className="flex gap-3 mt-6 justify-center">
            <button
              data-testid="testimonial-prev"
              onClick={() => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)}
              className="w-12 h-12 border border-border hover:border-primary text-muted-foreground hover:text-primary flex items-center justify-center transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" /></svg>
            </button>
            <button
              data-testid="testimonial-next"
              onClick={() => setActive((a) => (a + 1) % testimonials.length)}
              className="w-12 h-12 border border-border hover:border-primary text-muted-foreground hover:text-primary flex items-center justify-center transition-all duration-300"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
