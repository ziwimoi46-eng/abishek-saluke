import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import ArchScene from "@/components/three/ArchScene";

export default function Hero() {
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const [cursorX, setCursorX] = useState(0);
  const [cursorY, setCursorY] = useState(0);
  const cursorLerpX = useRef(0);
  const cursorLerpY = useRef(0);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      setMouseX(nx);
      setMouseY(ny);
      cursorLerpX.current = e.clientX;
      cursorLerpY.current = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    let currentX = 0, currentY = 0;
    const animateCursor = () => {
      currentX += (cursorLerpX.current - currentX) * 0.08;
      currentY += (cursorLerpY.current - currentY) * 0.08;
      setCursorX(currentX);
      setCursorY(currentY);
      rafRef.current = requestAnimationFrame(animateCursor);
    };
    rafRef.current = requestAnimationFrame(animateCursor);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const words = ["Designing", "Modern", "Spaces", "That", "Inspire"];

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#080810]" data-testid="hero-section">
      <ArchScene mouseX={mouseX} mouseY={mouseY} />

      <div
        className="hidden md:block fixed pointer-events-none z-50"
        style={{ left: cursorX, top: cursorY, transform: "translate(-50%,-50%)" }}
      >
        <div className="w-2 h-2 rounded-full bg-primary/80" />
      </div>
      <motion.div
        className="hidden md:block fixed pointer-events-none z-40 rounded-full border border-primary/40"
        style={{ left: cursorX, top: cursorY, x: "-50%", y: "-50%" }}
        animate={{ width: 44, height: 44 }}
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
      />

      <div className="absolute inset-0 bg-radial-gradient" style={{
        background: "radial-gradient(ellipse 70% 60% at 50% 50%, transparent 30%, rgba(8,8,16,0.85) 100%)"
      }} />
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to bottom, rgba(8,8,16,0.5) 0%, transparent 30%, transparent 70%, rgba(8,8,16,0.9) 100%)"
      }} />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="h-[1px] w-12 bg-primary/60" />
          <span className="text-[10px] tracking-[0.35em] text-primary/80 uppercase">
            Aurangabad, Maharashtra
          </span>
          <div className="h-[1px] w-12 bg-primary/60" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-6"
        >
          Architecture · Interior · Planning
        </motion.p>

        <div className="overflow-hidden flex flex-wrap justify-center gap-x-4 gap-y-1 mb-6">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.9, delay: 1.6 + i * 0.12, ease: [0.33, 1, 0.68, 1] }}
              className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-foreground font-light leading-tight"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.4 }}
          className="text-sm md:text-base text-muted-foreground max-w-md mb-12 tracking-wide"
        >
          Luxury Architecture & Interior Design Studio in Aurangabad
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.7 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <motion.button
            data-testid="btn-explore-projects"
            onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3.5 border border-primary/60 text-primary text-sm tracking-[0.15em] uppercase hover:bg-primary hover:text-primary-foreground transition-all duration-400 relative overflow-hidden group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Explore Projects</span>
            <span className="absolute inset-0 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-400 origin-left" />
          </motion.button>
          <motion.button
            data-testid="btn-book-consultation"
            onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
            className="px-8 py-3.5 bg-primary text-primary-foreground text-sm tracking-[0.15em] uppercase hover:bg-primary/80 transition-all duration-300 gold-glow"
            whileHover={{ scale: 1.02, boxShadow: "0 0 30px rgba(200,169,110,0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            Book Consultation
          </motion.button>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[9px] tracking-[0.35em] text-muted-foreground uppercase">Scroll</span>
        <div className="w-[1px] h-14 bg-primary/20 relative overflow-hidden">
          <motion.div
            className="absolute top-0 w-full bg-primary"
            animate={{ height: ["0%", "100%", "0%"], top: ["0%", "0%", "100%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </div>
  );
}
