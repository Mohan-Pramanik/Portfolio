import { useEffect, useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import { profile } from "../data.js";

const links = ["about", "skills", "experience", "projects", "education", "certifications", "contact"];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    links.forEach((id) => document.getElementById(id) && io.observe(document.getElementById(id)));
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-4 top-4 z-50 mx-auto max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-ink/60 shadow-2xl shadow-black/40 backdrop-blur-xl">
      <motion.div style={{ scaleX: progress }} className="absolute inset-x-0 top-0 h-0.5 origin-left bg-gradient-to-r from-iris to-peach" />
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="font-display text-xl">{profile.name}</a>
        <ul className="hidden gap-6 lg:flex">
          {links.map((id) => (
            <li key={id}>
              <a href={`#${id}`} className={`text-sm capitalize transition-colors hover:text-iris ${active === id ? "text-iris" : "text-mute"}`}>
                {id}
              </a>
            </li>
          ))}
        </ul>
        <a href={`mailto:${profile.email}`} className="hidden rounded-full bg-paper px-5 py-2 text-sm font-medium text-ink transition hover:bg-iris md:block">
          Hire me
        </a>
        <button className="lg:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <span className="block h-0.5 w-6 bg-paper" /><span className="mt-1.5 block h-0.5 w-6 bg-paper" />
        </button>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden border-t border-line px-6 lg:hidden">
            {links.map((id) => (
              <li key={id} className="py-3"><a href={`#${id}`} onClick={() => setOpen(false)} className="text-lg capitalize">{id}</a></li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
