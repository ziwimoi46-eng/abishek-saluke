import { useRef, useMemo, useState, useEffect } from "react";

function FallbackBackground({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  return (
    <div className="absolute inset-0 overflow-hidden" style={{ background: "#080810" }}>
      <div
        className="absolute inset-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 60% 50% at ${50 + mouseX * 8}% ${50 + mouseY * 8}%, rgba(200,169,110,0.08) 0%, transparent 70%)`,
        }}
      />
      <div className="absolute inset-0">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="absolute border border-primary/10"
            style={{
              width: `${120 + i * 80}px`,
              height: `${120 + i * 80}px`,
              left: `${10 + i * 12}%`,
              top: `${5 + i * 10}%`,
              transform: `rotate(${i * 15}deg)`,
              animation: `float-slow ${5 + i * 0.7}s ease-in-out infinite`,
              animationDelay: `${i * 0.6}s`,
              opacity: 0.4 - i * 0.05,
            }}
          />
        ))}
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={`torus-${i}`}
            className="absolute border border-primary/[0.07] rounded-full"
            style={{
              width: `${80 + i * 60}px`,
              height: `${80 + i * 60}px`,
              right: `${8 + i * 10}%`,
              bottom: `${10 + i * 12}%`,
              animation: `float-medium ${4 + i * 0.8}s ease-in-out infinite`,
              animationDelay: `${i * 0.5}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0">
        {Array.from({ length: 80 }).map((_, i) => (
          <div
            key={`dot-${i}`}
            className="absolute rounded-full bg-primary"
            style={{
              width: `${1 + Math.random() * 2}px`,
              height: `${1 + Math.random() * 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.2 + Math.random() * 0.4,
              animation: `float-slow ${4 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={`line-h-${i}`}
            className="absolute w-full border-t border-primary/[0.04]"
            style={{ top: `${20 + i * 15}%` }}
          />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <div
            key={`line-v-${i}`}
            className="absolute h-full border-l border-primary/[0.03]"
            style={{ left: `${10 + i * 13}%` }}
          />
        ))}
      </div>
      <div
        className="absolute w-80 h-80 rounded-full pointer-events-none transition-all duration-500"
        style={{
          left: `${50 + mouseX * 15}%`,
          top: `${50 + mouseY * 15}%`,
          transform: "translate(-50%,-50%)",
          background: "radial-gradient(circle, rgba(200,169,110,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
    </div>
  );
}

let ThreeScene: React.ComponentType<{ mouseX: number; mouseY: number }> | null = null;

export default function ArchScene({ mouseX, mouseY }: { mouseX: number; mouseY: number }) {
  const [webglSupported, setWebglSupported] = useState<boolean | null>(null);
  const [ThreeComponent, setThreeComponent] = useState<React.ComponentType<{ mouseX: number; mouseY: number }> | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    const supported = !!gl;
    setWebglSupported(supported);

    if (supported) {
      import("./ThreeScene").then((mod) => {
        setThreeComponent(() => mod.default);
      }).catch(() => {
        setWebglSupported(false);
      });
    }
  }, []);

  if (webglSupported === null) {
    return <div className="absolute inset-0" style={{ background: "#080810" }} />;
  }

  if (!webglSupported || !ThreeComponent) {
    return <FallbackBackground mouseX={mouseX} mouseY={mouseY} />;
  }

  return <ThreeComponent mouseX={mouseX} mouseY={mouseY} />;
}
