import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2 } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import SectionHeading from "../components/SectionHeading";
import Reveal from "../components/Reveal";
import Button from "../components/Button";
import { PROFILE } from "../data/profile";

const inputClasses =
  "w-full rounded-xl border border-edge bg-panel-2 px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-500 outline-none transition-colors duration-300 focus:border-accent-400 focus:ring-2 focus:ring-accent-400/20";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact depuis votre portfolio — ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n—\n${form.name}\n${form.email}`);
    window.location.href = `${PROFILE.emailHref}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const contactRows = [
    { icon: MapPin, label: "Localisation", value: PROFILE.location },
    { icon: Phone, label: "Téléphone", value: PROFILE.phone, href: PROFILE.phoneHref },
    { icon: Mail, label: "Email", value: PROFILE.email, href: PROFILE.emailHref },
  ];

  return (
    <section id="contact" className="bg-ink py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index={7}
          eyebrow="Contact"
          title="Travaillons ensemble"
          description="Vous avez un projet, une opportunité ou souhaitez échanger ? N'hésitez pas à me contacter."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* ── Coordonnées ── */}
          <Reveal>
            <div className="flex h-full flex-col gap-5">
              <div className="rounded-2xl border border-edge bg-panel p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-zinc-100">Mes coordonnées</h3>
                <ul className="mt-5 space-y-5">
                  {contactRows.map((row) => (
                    <li key={row.label} className="flex items-start gap-3">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent-400/20 bg-accent-500/10 text-accent-400">
                        <row.icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-zinc-400">{row.label}</p>
                        {row.href ? (
                          <a
                            href={row.href}
                            className="block truncate text-sm font-medium text-zinc-200 transition-colors hover:text-accent-400"
                          >
                            {row.value}
                          </a>
                        ) : (
                          <p className="text-sm font-medium text-zinc-200">{row.value}</p>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-edge bg-panel p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
                  Mes réseaux
                </p>
                <div className="mt-4 flex gap-3">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-panel-2 text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:bg-accent-soft hover:text-accent-400"
                    aria-label="GitHub"
                  >
                    <FaGithub className="h-5 w-5" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-edge bg-panel-2 text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent-400/50 hover:bg-accent-soft hover:text-accent-400"
                    aria-label="LinkedIn"
                  >
                    <FaLinkedinIn className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* ── Formulaire ── */}
          <Reveal delay={120}>
            <form
              onSubmit={handleSubmit}
              className="h-full rounded-2xl border border-edge bg-panel p-6 sm:p-8"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-zinc-300">
                    Nom
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Votre nom"
                    value={form.name}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-zinc-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="vous@exemple.com"
                    value={form.email}
                    onChange={handleChange}
                    className={inputClasses}
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={6}
                  placeholder="Votre message…"
                  value={form.message}
                  onChange={handleChange}
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button
                  type="submit"
                  size="lg"
                  className="bg-accent-400 text-white hover:bg-accent-500"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Envoyer le message
                </Button>

                {sent && (
                  <p className="inline-flex items-center gap-2 text-sm text-accent-300">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    Merci ! Votre messagerie s'ouvre pour l'envoi.
                  </p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
