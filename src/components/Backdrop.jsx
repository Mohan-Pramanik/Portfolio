import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useScroll, useTransform } from "motion/react";
import { profile } from "../data.js";

// Canvas starfield: twinkling stars, mouse + scroll parallax, shooting stars.
function Starfield() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cols = ["255,255,255", "190,190,255", "255,214,190"];
    let w, h, stars = [], shoots = [], raf, mx = 0, my = 0, tx = 0, ty = 0;

    const init = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = innerWidth; h = innerHeight;
      c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(380, Math.floor((w * h) / 5500));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h, z: Math.random() * 0.9 + 0.1,
        r: Math.random() * 1.3 + 0.3, p: Math.random() * 6.28, s: Math.random() * 0.025 + 0.005,
        c: cols[Math.floor(Math.random() * 3)], big: Math.random() < 0.07,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      mx += (tx - mx) * 0.05; my += (ty - my) * 0.05;
      for (const s of stars) {
        s.p += s.s;
        if (!reduce) { s.y -= s.z * 0.1; if (s.y < -5) s.y = h + 5; }
        const x = (((s.x - mx * s.z * 40) % w) + w) % w;
        const y = (((s.y - scrollY * s.z * 0.15 - my * s.z * 40) % h) + h) % h;
        const a = (0.3 + 0.7 * Math.abs(Math.sin(s.p))) * (0.3 + s.z * 0.7);
        ctx.fillStyle = `rgba(${s.c},${a})`;
        if (s.big) { ctx.shadowColor = `rgb(${s.c})`; ctx.shadowBlur = 14; }
        ctx.beginPath(); ctx.arc(x, y, s.r * s.z + 0.25 + (s.big ? 0.8 : 0), 0, 6.283); ctx.fill();
        if (s.big) {
          ctx.shadowBlur = 0; ctx.strokeStyle = `rgba(${s.c},${a * 0.55})`; ctx.lineWidth = 0.6;
          const l = 4 + a * 8;
          ctx.beginPath(); ctx.moveTo(x - l, y); ctx.lineTo(x + l, y); ctx.moveTo(x, y - l); ctx.lineTo(x, y + l); ctx.stroke();
        }
      }
      if (!reduce && Math.random() < 0.004) shoots.push({ x: Math.random() * w, y: Math.random() * h * 0.5, vx: 9 + Math.random() * 5, vy: 4 + Math.random() * 3, life: 1 });
      shoots = shoots.filter((m) => m.life > 0);
      for (const m of shoots) {
        const tail = 14 * m.life;
        const g = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * tail, m.y - m.vy * tail);
        g.addColorStop(0, `rgba(255,255,255,${m.life})`); g.addColorStop(1, "rgba(139,140,255,0)");
        ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(m.x - m.vx * tail, m.y - m.vy * tail); ctx.stroke();
        m.x += m.vx; m.y += m.vy; m.life -= 0.018;
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };

    const move = (e) => { tx = e.clientX / w - 0.5; ty = e.clientY / h - 0.5; };
    const resize = () => { init(); if (reduce) draw(); };
    init(); draw();
    addEventListener("resize", resize); addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

// Eight CSS planets that drift at different speeds as you scroll (parallax).
const SPHERES = [
  ["right-[5%] top-[50%] max-md:-right-[14%] max-md:scale-75", "12rem", "radial-gradient(ellipse 15% 10% at 66% 62%, #b8472f 0 55%, transparent 100%), repeating-linear-gradient(-6deg, rgb(110 60 35 / .35) 0 7px, rgb(255 235 205 / .14) 7px 16px, rgb(170 105 62 / .3) 16px 25px), radial-gradient(circle at 30% 28%, #f7dcb8, #c98a55 50%, #4a2a22 100%)", "0 0 80px rgb(255 170 110 / .25)", 500, 10],
  // [position classes, size, background, glow, parallax, float seconds]
  ["left-[9%] top-[22%]", "3.5rem", "radial-gradient(circle at 32% 30%, #f5f0e8, #9a97a8 60%, #3a3a52 100%)", "0 0 30px rgb(233 237 247 / .15)", 800, 7],
  ["left-[-4%] top-[68%] max-md:-left-[22%] max-md:scale-75", "18rem", "repeating-linear-gradient(8deg, rgb(255 255 255 / .07) 0 14px, transparent 14px 34px), radial-gradient(circle at 30% 28%, #b4b3ff, #5a5bd0 50%, #1a1d4d 100%)", "0 0 90px rgb(139 140 255 / .25)", 250, 13],
  ["right-[24%] top-[10%] max-md:hidden", "5rem", "radial-gradient(ellipse at 62% 58%, rgb(90 210 150 / .6) 0 16%, transparent 18%), radial-gradient(circle at 30% 28%, #9bdcff, #2d6fd1 46%, #0b2a5e 100%)", "0 0 40px rgb(80 160 255 / .3)", 600, 9],
  ["left-[40%] top-[84%] max-md:hidden", "3.25rem", "radial-gradient(circle at 30% 28%, #ffb08a, #d9532f 50%, #4a1a14 100%)", "0 0 30px rgb(255 120 80 / .2)", 350, 8],
  ["right-[-3%] top-[88%] max-md:hidden", "11rem", "repeating-linear-gradient(-6deg, rgb(255 255 255 / .08) 0 10px, transparent 10px 26px), radial-gradient(circle at 30% 28%, #a8f0f4, #3aa6b9 50%, #0f3a55 100%)", "0 0 70px rgb(58 166 185 / .25)", 450, 11],
  ["left-[62%] top-[5%] max-md:hidden", "1.75rem", "radial-gradient(circle at 30% 30%, #e8d9ff, #8a6cd9 60%, #2a1a55 100%)", "0 0 20px rgb(180 150 255 / .25)", 900, 6],
  ["left-[3%] top-[44%] max-md:hidden", "2.5rem", "radial-gradient(circle at 30% 30%, #ffe9b0, #d9a43a 55%, #5a3a10 100%)", "0 0 26px rgb(255 200 90 / .2)", 550, 10],
];

function Sphere({ pos, size, bg, glow, speed, secs }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 4000], [0, -speed]);
  return (
    <motion.div style={{ y }} className={`absolute opacity-80 ${pos}`}>
      <div className="rounded-full" style={{ width: size, height: size, animation: `bob ${secs}s ease-in-out infinite`, background: bg, boxShadow: `inset -0.14em -0.12em 0.3em rgb(0 0 0 / .65), ${glow}`, fontSize: size }} />
    </motion.div>
  );
}

function Planets() {
  return SPHERES.map(([pos, size, bg, glow, speed, secs]) => <Sphere key={pos} pos={pos} size={size} bg={bg} glow={glow} speed={speed} secs={secs} />);
}

// Galaxy backdrop: stars, a slowly rotating spiral galaxy, nebula glows and a cursor light.
export function Aurora() {
  const mx = useMotionValue(-400), my = useMotionValue(-400);
  const x = useSpring(mx, { stiffness: 90, damping: 20 }), y = useSpring(my, { stiffness: 90, damping: 20 });
  useEffect(() => {
    const move = (e) => { mx.set(e.clientX - 250); my.set(e.clientY - 250); };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);
  const mask = "radial-gradient(circle, #000 0%, transparent 68%)";
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #060a18 0%, #0b0f2c 50%, #1b1243 100%)" }} />
      <div className="absolute left-1/2 top-1/2 h-[34vh] w-[170vw] -translate-x-1/2 -translate-y-1/2 -rotate-[24deg] opacity-80 blur-2xl"
        style={{ background: "linear-gradient(90deg, transparent, rgb(139 140 255 / .18) 25%, rgb(255 200 170 / .2) 50%, rgb(139 140 255 / .18) 75%, transparent)", maskImage: "linear-gradient(180deg, transparent, #000 50%, transparent)", WebkitMaskImage: "linear-gradient(180deg, transparent, #000 50%, transparent)" }} />
      <div className="absolute left-1/2 top-1/2 h-[9vh] w-[150vw] -translate-x-1/2 -translate-y-1/2 -rotate-[24deg] opacity-50 blur-xl"
        style={{ background: "linear-gradient(90deg, transparent, rgb(233 237 247 / .22) 50%, transparent)" }} />
      <div className="absolute left-[28%] top-[6%] h-[28rem] w-[28rem] rounded-full bg-[#c04fd0]/10 blur-[140px] mix-blend-screen" style={{ animation: "blob 34s ease-in-out infinite" }} />
      <div className="absolute -right-24 bottom-[8%] h-[30rem] w-[30rem] rounded-full bg-[#3b82f6]/10 blur-[140px] mix-blend-screen" style={{ animation: "blob 38s ease-in-out infinite reverse" }} />
      <div className="absolute -left-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-peach/10 blur-[130px]" style={{ animation: "blob 30s ease-in-out infinite" }} />
      <div className="absolute -bottom-40 left-1/3 h-[30rem] w-[30rem] rounded-full bg-iris/15 blur-[130px]" style={{ animation: "blob 26s ease-in-out infinite reverse" }} />
      <div
        className="absolute -right-[18vw] -top-[18vw] h-[min(75vw,950px)] w-[min(75vw,950px)] rounded-full opacity-50 blur-xl"
        style={{
          background: "conic-gradient(from 0deg, transparent, rgb(139 140 255 / .55), transparent 22%, rgb(255 180 138 / .4) 45%, transparent 62%, rgb(139 140 255 / .45) 80%, transparent)",
          maskImage: mask, WebkitMaskImage: mask, animation: "orbit 160s linear infinite",
        }}
      >
        <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-paper/40 blur-3xl" />
      </div>
      <Planets />
      <Starfield />
      <motion.div style={{ x, y }} className="absolute h-[500px] w-[500px] rounded-full bg-iris/10 blur-3xl max-md:hidden" />
      <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse at center, transparent 55%, rgb(5 8 20 / .65) 100%)" }} />
      <div className="absolute inset-0 opacity-[.07] mix-blend-overlay"
        style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 .6 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")" }} />
    </div>
  );
}

// Intro screen: counts to 100, then lifts away.
export function Preloader() {
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setInterval(() => setN((v) => { if (v >= 100) { clearInterval(t); setTimeout(() => setDone(true), 250); return 100; } return v + 4; }), 35);
    return () => clearInterval(t);
  }, []);
  return (
    <AnimatePresence>
      {!done && (
        <motion.div exit={{ y: "-100%" }} transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink">
          <p className="font-display text-3xl italic text-mute">{profile.name}</p>
          <p className="grad-text mt-4 font-display text-8xl">{n}</p>
          <div className="mt-6 h-px w-48 bg-line"><div className="h-full bg-iris transition-all" style={{ width: `${n}%` }} /></div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
