import { useState,useRef,useLayoutEffect } from "react";
import { motion, AnimatePresence , useScroll} from "motion/react";
import { Reveal, Section, ProjectImage } from "./ui.jsx";
import { Tilt } from "./Effects.jsx";
import { profile, skills, experience, projects, education, certifications, testimonials , stats} from "../data.js";

const icons = {
  pin: <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
  mail: <path d="M4 6h16v12H4z M4 7l8 6 8-6" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />,
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {icons[name]}
    </svg>
  );
}

export function About() {
  const [lead, ...rest] = profile.about;
  const info = [
    ["pin", "Location", profile.location],
    ["mail", "Email", profile.email, `mailto:${profile.email}`],
    ["phone", "Phone", profile.phone, `tel:${profile.phone}`],
    ["spark", "Availability", profile.status],
  ];

  return (
    <Section id="about" title="About me">
      <div className="grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
        {/* Left: story */}
        <div>
          <Reveal className="relative pl-8">
            <span className="absolute left-0 top-1 h-full w-px bg-gradient-to-b from-iris via-peach to-transparent" />
            <span className="grad-text absolute -left-1 -top-8 font-display text-8xl leading-none">“</span>
            <p className="font-display text-2xl italic leading-snug sm:text-3xl">{lead}</p>
          </Reveal>

          <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-paper/75">
            {rest.map((p) => <p key={p}>{p}</p>)}
          </Reveal>

          <Reveal delay={0.2} className="mt-10 grid grid-cols-3 divide-x divide-line overflow-hidden rounded-2xl border border-line bg-panel/60 backdrop-blur">
            {stats.slice(0, 3).map((s) => (
              <div key={s.label} className="px-4 py-6 text-center">
                <p className="grad-text font-display text-4xl">{s.value}</p>
                <p className="mt-1 text-xs text-mute sm:text-sm">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Right: profile card */}
        <Reveal delay={0.15}>
          <Tilt className="rounded-3xl">
            <div className="rounded-3xl p-px" style={{ background: "linear-gradient(135deg, rgb(139 140 255 / .7), rgb(34 44 77 / .6) 40%, rgb(255 180 138 / .6))" }}>
              <div className="rounded-[calc(1.5rem-1px)] bg-panel/90 p-8 backdrop-blur-xl">
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-iris to-peach">
                    {profile.photo
                      ? <img src={profile.photo} alt={profile.name} className="h-full w-full object-cover object-top" />
                      : <div className="flex h-full items-center justify-center font-display text-3xl text-ink">{profile.name[0]}</div>}
                  </div>
                  <div>
                    <p className="font-display text-xl leading-tight">{profile.name}</p>
                    <p className="mt-1 text-sm text-peach">{profile.role}</p>
                  </div>
                </div>

                <ul className="mt-8 space-y-5 border-t border-line pt-8">
                  {info.map(([icon, label, value, href]) => (
                    <li key={label} className="flex items-center gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-ink/60 text-iris">
                        <Icon name={icon} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-widest text-mute">{label}</p>
                        {href
                          ? <a href={href} className="block truncate hover:text-iris">{value}</a>
                          : <p>{value}</p>}
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={profile.resume} download className="rounded-full bg-iris px-6 py-2.5 text-sm font-medium text-ink transition hover:bg-paper">Download résumé</a>
                  <a href={`mailto:${profile.email}`} className="rounded-full border border-line px-6 py-2.5 text-sm transition hover:border-iris hover:text-iris">Email me</a>
                </div>
              </div>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </Section>
  );
}

const C = 2 * Math.PI * 34;

export function Skills() {
  const [tab, setTab] = useState(0);
  return (
    <Section id="skills" title="Skills" intro="The tools I reach for to take a product from idea to launch.">
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#8b8cff" /><stop offset="100%" stopColor="#ffb48a" /></linearGradient>
      </svg>

      <Reveal>
        <div role="tablist" className="mb-10 inline-flex flex-wrap gap-1 rounded-full border border-line bg-panel/70 p-1 backdrop-blur">
          {skills.map((g, i) => (
            <button key={g.group} role="tab" aria-selected={tab === i} onClick={() => setTab(i)} className="relative rounded-full px-6 py-2.5 text-sm">
              {tab === i && <motion.span layoutId="skillTab" className="absolute inset-0 rounded-full bg-gradient-to-r from-iris to-peach" />}
              <span className={`relative ${tab === i ? "font-medium text-ink" : "text-mute hover:text-paper"}`}>{g.group}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {skills[tab].items.map(([name, icon]) => (
            <Tilt key={name} className="rounded-2xl">
              <div className="group flex flex-col items-center rounded-2xl border border-line bg-panel/70 px-4 py-8 text-center backdrop-blur transition-colors hover:border-iris/60">
                <div className="relative h-24 w-24">
                  <svg viewBox="0 0 80 80" className="-rotate-90" aria-hidden="true">
                    <circle cx="40" cy="40" r="34" fill="none" stroke="rgb(255 255 255 / .07)" strokeWidth="5" />
                    <motion.circle cx="40" cy="40" r="34" fill="none" stroke="url(#ringGrad)" strokeWidth="5" strokeLinecap="round" strokeDasharray={C}
                      initial={{ strokeDashoffset: C }} whileInView={{ strokeDashoffset: 0 }} viewport={{ once: true }} transition={{ duration: 1.2 }}
                      style={{ filter: "drop-shadow(0 0 4px rgb(139 140 255 / .6))" }} />
                  </svg>
                  <span className="absolute inset-0 m-auto flex h-16 w-16 items-center justify-center rounded-full bg-paper font-display text-2xl text-ink transition duration-300 group-hover:scale-110">
                    <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${icon}/${icon}-original.svg`} alt="" loading="lazy" className="h-9 w-9"
                      onError={(e) => { e.currentTarget.outerHTML = name[0]; }} />
                  </span>
                </div>
                <h3 className="mt-5 font-medium">{name}</h3>
              </div>
            </Tilt>
          ))}
        </motion.div>
      </AnimatePresence>
    </Section>
  );
}


export function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  return (
    <Section id="experience" title="Experience" intro="Where I've worked and what I've shipped along the way.">
      <div ref={ref} className="relative">
        {/* timeline line: faint track + glowing line that fills as you scroll */}
        <div className="absolute left-4 top-0 h-full w-px bg-line md:left-1/2" />
        <motion.div
          style={{ scaleY: scrollYProgress }}
          className="absolute left-4 top-0 h-full w-0.5 origin-top bg-gradient-to-b from-iris to-peach shadow-[0_0_12px_#8b8cff] md:left-1/2"
        />

        {experience.map((e, i) => (
          <Reveal key={e.role} className={`relative mb-12 pl-12 last:mb-0 md:w-1/2 md:pl-0 ${i % 2 ? "md:ml-auto md:pl-12" : "md:pr-12"}`}>
            {/* glowing, pulsing dot */}
            <span className={`absolute left-2 top-9 h-4 w-4 rounded-full border-2 border-iris bg-ink shadow-[0_0_18px_#8b8cff] ${i % 2 ? "md:-left-2" : "md:-right-2 md:left-auto"}`}>
              <span className="absolute inset-0 animate-ping rounded-full bg-iris/60" />
            </span>

            <Tilt className="rounded-2xl">
              {/* gradient border */}
              <div className="rounded-2xl bg-gradient-to-br from-iris/50 via-line to-peach/40 p-px transition hover:from-iris hover:to-peach">
                <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-panel/90 p-7 backdrop-blur-xl">
                  {/* big faded number */}
                  <span className="pointer-events-none absolute -right-2 -top-4 font-display text-8xl text-white/[.04]">0{i + 1}</span>

                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-iris to-peach font-display text-2xl text-ink ring-4 ring-iris/20">{e.org[0]}</div>
                    <div>
                      <h3 className="font-display text-2xl leading-tight">{e.role}</h3>
                      <p className="mt-1 text-mute">{e.org}</p>
                    </div>
                  </div>

                  <p className="mt-5 flex items-center gap-3 text-sm text-peach">
                    {e.when}
                    {e.current && <span className="flex items-center gap-1.5 rounded-full bg-iris/15 px-3 py-0.5 text-xs text-iris"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-iris" />Current</span>}
                  </p>

                  <ul className="mt-4 space-y-2 text-paper/75">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-iris to-peach" />{p}</li>
                    ))}
                  </ul>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {e.tags.map((t) => <li key={t} className="rounded-full border border-iris/30 bg-iris/10 px-3 py-1 text-xs text-iris transition hover:bg-iris hover:text-ink">{t}</li>)}
                  </ul>
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

////Project
const FIRST_PROJECTS = 2;

export function Projects() {
  const [all, setAll] = useState(false);
  const btn = useRef(null);
  const before = useRef(null);
  const shown = all ? projects : projects.slice(0, FIRST_PROJECTS);

  function toggle() {
    // only when collapsing: remember where the button is so it stays put
    if (all) before.current = btn.current.getBoundingClientRect().top;
    setAll(!all);
  }

  useLayoutEffect(() => {
    if (before.current == null) return;
    const diff = btn.current.getBoundingClientRect().top - before.current;
    window.scrollBy({ top: diff, behavior: "instant" });
    before.current = null;
  }, [all]);

  return (
    <Section id="projects" title="Selected projects" intro="A few things I've designed and built, from first sketch to shipped product.">
      <div className="grid gap-8 md:grid-cols-2">
        {shown.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.1}>
            <Tilt className="h-full rounded-2xl">
              <article className="group h-full overflow-hidden rounded-2xl border border-line bg-panel transition-colors duration-500 hover:border-iris/60 backdrop-blur">
                <div className="overflow-hidden"><div className="transition duration-700 group-hover:scale-105"><ProjectImage project={p} /></div></div>
                <div className="p-7">
                  <h3 className="font-display text-2xl">{p.title}</h3>
                  <p className="mt-3 text-mute">{p.desc}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.tags.map((t) => <li key={t} className="rounded-full bg-line px-3 py-1 text-xs text-iris">{t}</li>)}
                  </ul>
                  <div className="mt-6 flex gap-6 text-sm">
                    <a href={p.live} target="_blank" rel="noreferrer" className="font-medium text-peach hover:underline">Live demo</a>
                    <a href={p.code} target="_blank" rel="noreferrer" className="text-mute hover:text-paper hover:underline">Source code</a>
                  </div>
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </div>

      {projects.length > FIRST_PROJECTS && (
        <div className="mt-10 text-center">
          <button
            ref={btn}
            onClick={toggle}
            aria-expanded={all}
            className="rounded-full border border-line bg-panel/60 px-8 py-3 text-sm backdrop-blur transition hover:border-iris hover:text-iris"
          >
            {all ? "See less ↑" : `See more (${projects.length - FIRST_PROJECTS}) ↓`}
          </button>
        </div>
      )}
    </Section>
  );
}


function CertImage({ item }) {
  if (item.image) return <img src={item.image} alt={`${item.title} certificate`} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-105" />;
  return (
    <div className="flex aspect-[4/3] w-full items-center justify-center bg-gradient-to-br from-iris/25 via-panel to-peach/20 p-5" role="img" aria-label={`${item.title} certificate placeholder`}>
      <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-peach/40 text-center">
        <span className="text-xs uppercase tracking-[0.35em] text-mute">{item.kind}</span>
        <span className="my-3 flex h-12 w-12 items-center justify-center rounded-full border border-peach/60 text-xl text-peach">✦</span>
        <span className="px-4 font-display text-sm text-paper/80">{item.org}</span>
      </div>
    </div>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education" intro="The foundation behind the work.">
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.title} delay={i * 0.1}>
            <Tilt className="h-full rounded-2xl">
              <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-panel/80 p-8 backdrop-blur transition-colors hover:border-iris/60">
                <span className="pointer-events-none absolute -right-3 -top-5 font-display text-8xl text-white/[.04]">{e.when.slice(0, 4)}</span>
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-iris to-peach font-display text-2xl text-ink">{e.org[0]}</div>
                <p className="mt-6 text-sm text-peach">{e.when}</p>
                <h3 className="mt-2 font-display text-2xl leading-snug">{e.title}</h3>
                <p className="mt-1 text-mute">{e.org}</p>
                <p className="mt-4 text-paper/70">{e.note}</p>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

const FIRST_ROW = 3;

export function Certifications() {
  const [zoom, setZoom] = useState(null);
  const [all, setAll] = useState(false);
  const btn = useRef(null);
  const before = useRef(null);
  const shown = all ? certifications : certifications.slice(0, FIRST_ROW);

 function toggle() {
  // only when collapsing: remember where the button is so it stays put
  if (all) before.current = btn.current.getBoundingClientRect().top;
  setAll(!all);
}

  // after the list changes, scroll by the difference so the button stays put
  useLayoutEffect(() => {
    if (before.current == null) return;
    const diff = btn.current.getBoundingClientRect().top - before.current;
    window.scrollBy({ top: diff, behavior: "instant" });
    before.current = null;
  }, [all]);

  return (
    <Section id="certifications" title="Certifications" intro="Professional credentials. Click a certificate to view it larger.">
      <div className="grid gap-6 md:grid-cols-3">
        {shown.map((e, i) => (
          <Reveal key={e.title} delay={(i % FIRST_ROW) * 0.08}>
            <Tilt className="h-full rounded-2xl">
              <div className="group h-full overflow-hidden rounded-2xl border border-line bg-panel/80 backdrop-blur transition-colors hover:border-iris/60">
                <button type="button" disabled={!e.image} onClick={() => setZoom(e)} className="block w-full overflow-hidden text-left enabled:cursor-zoom-in" aria-label={`View ${e.title}`}>
                  <CertImage item={e} />
                </button>
                <div className="p-6">
                  <p className="text-sm text-peach">{e.when}</p>
                  <h3 className="mt-2 font-display text-xl leading-snug">{e.title}</h3>
                  <p className="mt-1 text-mute">{e.org}</p>
                  {e.link && <a href={e.link} target="_blank" rel="noreferrer" className="mt-4 inline-block text-sm text-iris hover:underline">View credential ↗</a>}
                </div>
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>

      {certifications.length > FIRST_ROW && (
        <div className="mt-10 text-center">
          <button
            ref={btn}
            onClick={toggle}
            aria-expanded={all}
            className="rounded-full border border-line bg-panel/60 px-8 py-3 text-sm backdrop-blur transition hover:border-iris hover:text-iris"
          >
            {all ? "See less ↑" : `See more (${certifications.length - FIRST_ROW}) ↓`}
          </button>
        </div>
      )}

      <AnimatePresence>
        {zoom && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setZoom(null)}
            className="fixed inset-0 z-[90] flex cursor-zoom-out items-center justify-center bg-ink/90 p-6 backdrop-blur-md" role="dialog" aria-label={zoom.title}>
            <motion.img initial={{ scale: 0.92 }} animate={{ scale: 1 }} exit={{ scale: 0.92 }} src={zoom.image} alt={zoom.title} className="max-h-[85vh] max-w-full rounded-xl border border-line shadow-2xl" />
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

export function Testimonials() {
  return (
    <Section id="testimonials" title="Kind words">
      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <Reveal key={t.name} delay={i * 0.1}>
            <figure className="h-full rounded-2xl border border-line bg-panel p-8">
              <blockquote className="font-display text-xl italic leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-6 text-sm"><span className="text-paper">{t.name}</span><span className="text-mute"> — {t.role}</span></figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
