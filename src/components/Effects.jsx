import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// Element gently follows the cursor when hovered.
export function Magnetic({ children, strength = 0.3 }) {
  const ref = useRef(null);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 220, damping: 14 }), y = useSpring(my, { stiffness: 220, damping: 14 });
  return (
    <motion.div
      ref={ref} style={{ x, y }} className="inline-block"
      onMouseMove={(e) => { const r = ref.current.getBoundingClientRect(); mx.set((e.clientX - r.left - r.width / 2) * strength); my.set((e.clientY - r.top - r.height / 2) * strength); }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
    >
      {children}
    </motion.div>
  );
}

// 3D tilt + light spotlight that follows the pointer.
export function Tilt({ children, className = "" }) {
  const ref = useRef(null);
  const rx = useMotionValue(0), ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 150, damping: 18 }), sry = useSpring(ry, { stiffness: 150, damping: 18 });
  return (
    <motion.div
      ref={ref} className={`spot relative ${className}`}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onMouseMove={(e) => {
        const r = ref.current.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        ry.set((px - 0.5) * 10); rx.set((0.5 - py) * 10);
        ref.current.style.setProperty("--mx", `${px * 100}%`); ref.current.style.setProperty("--my", `${py * 100}%`);
      }}
      onMouseLeave={() => { rx.set(0); ry.set(0); }}
    >
      {children}
    </motion.div>
  );
}

export function Typewriter({ words }) {
  const [i, setI] = useState(0), [txt, setTxt] = useState(""), [del, setDel] = useState(false);
  useEffect(() => {
    const w = words[i]; let t;
    if (!del && txt === w) t = setTimeout(() => setDel(true), 1500);
    else if (del && txt === "") { setDel(false); setI((i + 1) % words.length); }
    else t = setTimeout(() => setTxt(del ? w.slice(0, txt.length - 1) : w.slice(0, txt.length + 1)), del ? 35 : 75);
    return () => clearTimeout(t);
  }, [txt, del, i, words]);
  return <span>{txt}<span className="animate-pulse text-iris">|</span></span>;
}

export function Marquee({ items }) {
  const row = [...items, ...items];
  return (
    <div className="marquee overflow-hidden border-y border-line bg-panel/40 py-6" aria-hidden="true">
      <div className="marquee-track flex w-max gap-12">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-12 font-display text-4xl sm:text-5xl outline-text transition hover:text-iris">
            {t} <span className="text-2xl text-peach">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
