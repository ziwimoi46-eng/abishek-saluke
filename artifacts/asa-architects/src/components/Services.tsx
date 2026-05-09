import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

const services = [
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="5" y="15" width="30" height="20" rx="0" />
        <path d="M5 15L20 5L35 15" />
        <line x1="15" y1="35" x2="15" y2="22" />
        <line x1="25" y1="35" x2="25" y2="22" />
        <line x1="15" y1="22" x2="25" y2="22" />
      </svg>
    ),
    title: "Architecture Planning",
    desc: "Complete architectural planning from concept to structural blueprint with precision engineering.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="4" y="4" width="32" height="32" rx="0" />
        <line x1="4" y1="14" x2="36" y2="14" />
        <line x1="14" y1="14" x2="14" y2="36" />
        <circle cx="9" cy="9" r="2" />
        <rect x="18" y="18" width="8" height="8" />
        <rect x="28" y="18" width="4" height="10" />
        <rect x="18" y="30" width="14" height="3" />
      </svg>
    ),
    title: "Luxury Interior Design",
    desc: "World-class interior curation — materials, lighting, and spatial harmony in perfect balance.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M4 36L4 22L20 8L36 22L36 36Z" />
        <line x1="15" y1="36" x2="15" y2="26" />
        <line x1="25" y1="36" x2="25" y2="26" />
        <rect x="15" y="26" width="10" height="10" />
        <line x1="20" y1="8" x2="20" y2="4" />
      </svg>
    ),
    title: "Residential Projects",
    desc: "Custom homes designed for generational living — where family stories unfold beautifully.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="4" y="10" width="32" height="26" rx="0" />
        <line x1="4" y1="10" x2="36" y2="10" />
        <line x1="14" y1="10" x2="14" y2="36" />
        <line x1="26" y1="10" x2="26" y2="36" />
        <line x1="4" y1="20" x2="14" y2="20" />
        <line x1="26" y1="20" x2="36" y2="20" />
        <rect x="17" y="24" width="6" height="12" />
      </svg>
    ),
    title: "Commercial Projects",
    desc: "Functional commercial spaces that inspire productivity and project brand identity.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="4" y="4" width="32" height="25" rx="0" />
        <line x1="4" y1="33" x2="36" y2="33" />
        <line x1="10" y1="33" x2="10" y2="36" />
        <line x1="30" y1="33" x2="30" y2="36" />
        <line x1="4" y1="4" x2="36" y2="4" strokeDasharray="2 2" />
        <path d="M10 15L18 22L28 12" strokeWidth="1.5" />
      </svg>
    ),
    title: "3D Elevation Design",
    desc: "Photorealistic 3D elevations that let you experience your home before the first brick is laid.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="20" cy="20" r="14" />
        <line x1="20" y1="6" x2="20" y2="14" />
        <line x1="20" y1="26" x2="20" y2="34" />
        <line x1="6" y1="20" x2="14" y2="20" />
        <line x1="26" y1="20" x2="34" y2="20" />
        <circle cx="20" cy="20" r="4" />
      </svg>
    ),
    title: "Project Consultation",
    desc: "Expert guidance at every project stage — from vision clarity to material selection and execution.",
  },
  {
    icon: (
      <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1">
        <rect x="4" y="4" width="32" height="32" rx="0" />
        <line x1="12" y1="4" x2="12" y2="36" strokeDasharray="2 3" />
        <line x1="20" y1="4" x2="20" y2="36" strokeDasharray="2 3" />
        <line x1="28" y1="4" x2="28" y2="36" strokeDasharray="2 3" />
        <line x1="4" y1="12" x2="36" y2="12" strokeDasharray="2 3" />
        <line x1="4" y1="20" x2="36" y2="20" strokeDasharray="2 3" />
        <line x1="4" y1="28" x2="36" y2="28" strokeDasharray="2 3" />
      </svg>
    ),
    title: "Space Planning",
    desc: "Scientific space planning that maximizes utility, flow, and experiential quality in every room.",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    setTilt({
      x: ((e.clientY - cy) / (rect.height / 2)) * 5,
      y: ((e.clientX - cx) / (rect.width / 2)) * -5,
    });
  };

  return (
    <motion.div
      ref={ref}
      data-testid={`service-card-${index}`}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.33, 1, 0.68, 1] }}
      style={{
        transform: hovered
          ? `perspective(600px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`
          : "perspective(600px) rotateX(0) rotateY(0)",
        transition: hovered ? "transform 0.15s" : "transform 0.5s",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
      className="glass p-8 relative overflow-hidden group cursor-pointer"
    >
      <div
        className="absolute inset-0 transition-all duration-500"
        style={{
          background: hovered
            ? "linear-gradient(135deg, rgba(200,169,110,0.06) 0%, transparent 100%)"
            : "transparent",
        }}
      />
      <div
        className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-primary/60 to-transparent transition-opacity duration-300"
        style={{ opacity: hovered ? 1 : 0.4 }}
      />
      <motion.div
        className="w-10 h-10 text-primary mb-6"
        animate={{ scale: hovered ? 1.1 : 1 }}
        transition={{ duration: 0.3 }}
      >
        {service.icon}
      </motion.div>
      <h3 className="font-serif text-xl text-foreground font-light mb-3">{service.title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.12, scale: 1.5 }}
          className="absolute -bottom-8 -right-8 w-20 h-20 rounded-full bg-primary"
          style={{ filter: "blur(20px)" }}
        />
      )}
    </motion.div>
  );
}

export default function Services() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-[#06060a]" data-testid="services-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center gap-4"
        >
          <div className="h-[1px] w-10 bg-primary" />
          <span className="text-[10px] tracking-[0.35em] text-primary uppercase">What We Offer</span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl text-foreground font-light"
          >
            Our Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 1, delay: 0.25 }}
            className="text-muted-foreground max-w-xs text-sm leading-relaxed"
          >
            A comprehensive suite of design and architecture services, each executed with the rigour 
            and artistry that Abhishek Salunke is known for across Maharashtra.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
