import { motion } from "motion/react";

export function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-6 py-24">
      <Reveal className="mb-14 max-w-2xl">
        <p className="mb-3 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-iris"><span className="h-px w-10 bg-iris" />{id}</p>
        <h2 className="font-display text-4xl sm:text-6xl">{title}</h2>
        {intro && <p className="mt-4 text-lg text-mute">{intro}</p>}
      </Reveal>
      {children}
    </section>
  );
}

// Real screenshot if provided, otherwise a generated browser-window preview.
export function ProjectImage({ project }) {
  const [r, g, b] = project.hue;
  if (project.image)
    return <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className="aspect-[16/10] w-full object-cover" />;
  return (
    <div
      className="aspect-[16/10] w-full p-5"
      style={{ background: `linear-gradient(135deg, rgb(${r} ${g} ${b} / .35), rgb(${r} ${g} ${b} / .05) 70%)` }}
      role="img"
      aria-label={`${project.title} preview`}
    >
      <div className="h-full overflow-hidden rounded-lg border border-white/10 bg-ink/80 shadow-2xl">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2">
          {[0, 1, 2].map((i) => <span key={i} className="h-2 w-2 rounded-full bg-white/20" />)}
        </div>
        <div className="grid h-full grid-cols-[1fr_2fr] gap-3 p-4">
          <div className="space-y-2">
            <div className="h-3 w-3/4 rounded" style={{ background: `rgb(${r} ${g} ${b})` }} />
            {[60, 80, 50, 70].map((w, i) => <div key={i} className="h-2 rounded bg-white/10" style={{ width: `${w}%` }} />)}
          </div>
          <div className="space-y-3">
            <div className="h-1/2 rounded-md" style={{ background: `rgb(${r} ${g} ${b} / .25)` }} />
            <div className="grid grid-cols-3 gap-2">
              {[0, 1, 2].map((i) => <div key={i} className="h-10 rounded bg-white/10" />)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
