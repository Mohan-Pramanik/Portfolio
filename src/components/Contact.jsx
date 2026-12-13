import { useState } from "react";
import { Reveal, Section } from "./ui.jsx";
import { profile } from "../data.js";

const field = "w-full rounded-xl border border-line bg-ink px-4 py-3 outline-none transition placeholder:text-mute/60 focus:border-iris";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function submit(e) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    // Opens the visitor's email app. Swap for Formspree / EmailJS to send directly.
    const body = `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <Section id="contact" title="Let's work together" intro="Have a project in mind or a role to fill? Send a message and I'll reply within two days.">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-6">
          {[["Email", profile.email, `mailto:${profile.email}`], ["Phone", profile.phone, `tel:${profile.phone}`], ["Location", profile.location]].map(([k, v, href]) => (
            <div key={k}>
              <p className="text-sm text-mute">{k}</p>
              {href ? <a href={href} className="font-display text-2xl hover:text-iris">{v}</a> : <p className="font-display text-2xl">{v}</p>}
            </div>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          {sent ? (
            <div className="rounded-2xl border border-iris/50 bg-panel p-10">
              <p className="font-display text-3xl text-peach">Message ready to send</p>
              <p className="mt-3 text-mute">Your email app should have opened. Thank you for reaching out.</p>
              <button onClick={() => setSent(false)} className="mt-6 text-sm underline">Write another message</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5 rounded-2xl border border-line bg-panel p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
                <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className={field} />
              </div>
              <textarea name="message" required rows={5} placeholder="Tell me about your project" aria-label="Message" className={`${field} resize-none`} />
              <button type="submit" className="rounded-full bg-iris px-8 py-3.5 font-medium text-ink transition hover:bg-paper">Send message</button>
            </form>
          )}
        </Reveal>
      </div>
    </Section>
  );
}
