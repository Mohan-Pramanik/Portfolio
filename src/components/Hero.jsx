import { motion } from "motion/react";
import { profile, stats } from "../data.js";
import { Magnetic, Typewriter } from "./Effects.jsx";

const up = (d) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] },
});


export default function Hero() {
  return (
    <section id="top">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-12 px-6 pb-16 pt-36 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <motion.p
            {...up(0.1)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-panel/70 px-4 py-1.5 text-sm text-mute backdrop-blur"
          >
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />{" "}
            {profile.status}
          </motion.p>
          <motion.h1
            {...up(0.2)}
            className="mt-8 font-display text-6xl leading-[1] sm:text-8xl"
          >
            Hi, I'm <br />
            <span className="grad-text">{profile.name}</span>
          </motion.h1>
          <motion.p
            {...up(0.35)}
            className="mt-6 text-xl text-paper/90 sm:text-3xl"
          >
            I build{" "}
            <span className="font-display italic text-peach">
              <Typewriter words={profile.roles} />
            </span>
          </motion.p>
          <motion.p
            {...up(0.45)}
            className="mt-5 max-w-xl text-lg leading-relaxed text-mute"
          >
            {profile.tagline}
          </motion.p>
          <motion.div
            {...up(0.55)}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <Magnetic>
              <a
                href="#projects"
                className="block rounded-full bg-iris px-8 py-3.5 font-medium text-ink shadow-lg shadow-iris/30 transition hover:bg-paper"
              >
                View projects →
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={profile.resume}
                download
                className="block rounded-full border border-line bg-panel/60 px-8 py-3.5 backdrop-blur transition hover:border-iris hover:text-iris"
              >
                Download résumé
              </a>
            </Magnetic>
          </motion.div>
          <motion.ul
            {...up(0.65)}
            className="mt-10 flex gap-6 text-sm text-mute"
          >
            {profile.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition hover:text-iris"
                >
                  {s.label} ↗
                </a>
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm"
        >
          {[
            ["-inset-6", "45s", "bg-peach shadow-[0_0_14px_#ffb48a]", ""],
            [
              "-inset-14",
              "80s",
              "bg-iris shadow-[0_0_14px_#8b8cff]",
              " reverse",
            ],
          ].map(([inset, dur, dot, dir]) => (
            <div
              key={inset}
              className={`absolute ${inset} rounded-full border border-dashed border-white/15 max-md:hidden`}
              style={{ animation: `orbit ${dur} linear infinite${dir}` }}
            >
              <span
                className={`absolute left-1/2 top-0 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ${dot}`}
              />
            </div>
          ))}
          <div className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-iris to-peach opacity-40 blur-2xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] border border-white/15 bg-panel">
            {profile.photo ? (
              <img
                src={profile.photo}
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />
            ) : (
              <div className="flex h-full items-center justify-center font-display text-9xl text-iris/70">
                {profile.name[0]}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* <div className="border-y border-line bg-panel/50 backdrop-blur">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="grad-text font-display text-5xl">{s.value}</dt>
              <dd className="mt-1 text-sm text-mute">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div> */}
    </section>
  );
}
