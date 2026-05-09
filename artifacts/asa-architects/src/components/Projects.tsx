import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import proj1 from "@assets/Screenshot_20260509-181940_Maps_1778331696409.jpg";
import proj2 from "@assets/Screenshot_20260509-181916_Maps_1778331696440.jpg";
import proj3 from "@assets/Screenshot_20260509-181839_Maps_1778331696545.jpg";
import proj4 from "@assets/Screenshot_20260509-181834_Maps_1778331696584.jpg";
import proj5 from "@assets/Screenshot_20260509-181741_Maps_1778331696641.jpg";
import proj6 from "@assets/Screenshot_20260509-181909_Maps_1778331696455.jpg";
import proj7 from "@assets/Screenshot_20260509-181819_Maps_1778331696673.jpg";
import proj8 from "@assets/Screenshot_20260509-181902_Maps_1778331696714.jpg";

const categories = ["All", "Luxury Residences", "Modern Villas", "Commercial Spaces", "Contemporary Architecture"];

const projects = [
  { id: 1, img: proj1, title: "Chavan Residency", category: "Luxury Residences", year: "2023", span: "row-span-2" },
  { id: 2, img: proj2, title: "Modern Duplex Villa", category: "Modern Villas", year: "2023", span: "" },
  { id: 3, img: proj3, title: "Heritage Contemporary", category: "Luxury Residences", year: "2022", span: "" },
  { id: 4, img: proj4, title: "Grand Facade Villa", category: "Modern Villas", year: "2022", span: "row-span-2" },
  { id: 5, img: proj5, title: "Commercial Complex", category: "Commercial Spaces", year: "2021", span: "" },
  { id: 6, img: proj6, title: "Aurangabad Sanitation Park", category: "Contemporary Architecture", year: "2023", span: "" },
  { id: 7, img: proj7, title: "Classic Bungalow", category: "Luxury Residences", year: "2022", span: "" },
  { id: 8, img: proj8, title: "City Public Park", category: "Contemporary Architecture", year: "2023", span: "" },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = (e.clientX - cx) / (rect.width / 2);
    const dy = (e.clientY - cy) / (rect.height / 2);
    setTilt({ x: dy * 6, y: dx * -6 });
  };

  return (
    <motion.div
      ref={ref}
      data-testid={`project-card-${project.id}`}
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.08, ease: [0.33, 1, 0.68, 1] }}
      className={`relative overflow-hidden cursor-pointer ${project.span}`}
      style={{
        transform: hovered
          ? `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.02)`
          : "perspective(800px) rotateX(0) rotateY(0) scale(1)",
        transition: hovered ? "transform 0.15s ease-out" : "transform 0.5s ease-out",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setTilt({ x: 0, y: 0 }); }}
    >
      <div className="relative h-72 md:h-full min-h-64 overflow-hidden">
        <img
          src={project.img}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{ transform: hovered ? "scale(1.08)" : "scale(1)" }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <motion.div
          className="absolute inset-0 border border-primary/40"
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        <div className="absolute bottom-0 left-0 right-0 p-6">
          <motion.p
            className="text-[9px] tracking-[0.25em] text-primary/80 uppercase mb-1"
            animate={{ opacity: hovered ? 1 : 0.7 }}
          >
            {project.category}
          </motion.p>
          <h3 className="font-serif text-xl text-foreground font-light">{project.title}</h3>
          <div className="flex items-center justify-between mt-2">
            <span className="text-[10px] text-muted-foreground tracking-wider">{project.year}</span>
            <motion.span
              className="text-[9px] tracking-[0.2em] text-primary uppercase"
              animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 10 }}
              transition={{ duration: 0.3 }}
            >
              View Project
            </motion.span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-100px" });

  const filtered = activeCategory === "All" ? projects : projects.filter(p => p.category === activeCategory);

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-background" data-testid="projects-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mb-6 flex items-center gap-4"
        >
          <div className="h-[1px] w-10 bg-primary" />
          <span className="text-[10px] tracking-[0.35em] text-primary uppercase">Our Work</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-serif text-5xl md:text-6xl text-foreground font-light mb-12"
        >
          Architectural Visions
        </motion.h2>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-wrap gap-3 mb-14"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              data-testid={`filter-${cat.toLowerCase().replace(/\s+/g, "-")}`}
              onClick={() => setActiveCategory(cat)}
              className={`text-[10px] tracking-[0.2em] uppercase px-5 py-2.5 transition-all duration-300 border ${
                activeCategory === cat
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-64">
          {filtered.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
