import { useState } from "react";
import { Check, Copy, Mail, MapPin, Send } from "lucide-react";

import Reveal from "../components/Reveal.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import SocialLinks from "../components/SocialLinks.jsx";
import { profile } from "../data/profile.js";
import { contactIsConfigured, sendContactMessage } from "../lib/contact.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY_FORM = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | mailto | error
  const [errorText, setErrorText] = useState("");
  const [copied, setCopied] = useState(false);

  const updateField = (field) => (event) => {
    setValues((previous) => ({ ...previous, [field]: event.target.value }));
    setErrors((previous) => ({ ...previous, [field]: undefined }));
    if (status !== "idle") setStatus("idle");
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = "Please tell me your name.";
    if (!values.email.trim()) next.email = "Please add your email so I can reply.";
    else if (!EMAIL_PATTERN.test(values.email.trim())) next.email = "That email address looks incomplete.";
    if (values.message.trim().length < 12) next.message = "A sentence or two, please (at least 12 characters).";
    return next;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // No key yet: hand the message to the visitor's mail app instead of
    // pointing at a service that would reject it.
    if (!contactIsConfigured()) {
      const subject = values.subject.trim() || `Portfolio enquiry from ${values.name.trim()}`;
      const body = `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
        subject,
      )}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }

    // The message is posted to a form service that forwards it to my inbox.
    setStatus("sending");
    setErrorText("");

    const result = await sendContactMessage({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });

    if (result.ok) {
      setStatus("sent");
      setValues(EMPTY_FORM);
    } else {
      setStatus("error");
      setErrorText(result.message);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section-shell">
      <div className="container-page">
        <SectionHeading
          eyebrow="06 · Contact"
          title="Let's Build Something Together"
          description="I'm open to entry-level IT support, QA and developer roles, plus internships where I can contribute, learn and grow."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Details */}
          <div className="space-y-5">
            <Reveal className="glass-panel p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">Direct line</h3>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2 break-all font-display text-lg font-medium text-white transition hover:text-accent-cyan"
                >
                  <Mail size={16} aria-hidden="true" className="shrink-0 text-accent-cyan" />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-400 transition hover:border-white/25 hover:text-white"
                  aria-label={copied ? "Email address copied" : "Copy email address"}
                >
                  {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                </button>
              </div>
              <p className="mt-2 text-xs text-zinc-500">
                {copied ? "Copied to your clipboard." : "Use the icon to copy the address."}
              </p>
            </Reveal>

            <Reveal delay={0.06} className="glass-panel p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">Based in</h3>
              <p className="mt-3 flex items-center gap-2 text-sm text-zinc-300">
                <MapPin size={15} aria-hidden="true" className="text-accent-violet" />
                {profile.location}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-zinc-500">
                Happy to work remotely or on-site. Response time is usually within a day.
              </p>
            </Reveal>

            <Reveal delay={0.12} className="glass-panel p-6">
              <h3 className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">Elsewhere</h3>
              <SocialLinks className="mt-4" />
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.08} className="glass-panel relative overflow-hidden p-6 sm:p-8">
            <span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent-blue/60 to-transparent"
            />

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-xs font-medium text-zinc-400">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={updateField("name")}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    className={`field ${errors.name ? "field-invalid" : ""}`}
                    placeholder="Your name"
                  />
                  {errors.name ? (
                    <p id="contact-name-error" className="mt-1.5 text-[11px] text-rose-300">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-xs font-medium text-zinc-400">
                    Email <span className="text-zinc-600">(required, replies go here)</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={updateField("email")}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className={`field ${errors.email ? "field-invalid" : ""}`}
                    placeholder="you@example.com"
                  />
                  {errors.email ? (
                    <p id="contact-email-error" className="mt-1.5 text-[11px] text-rose-300">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="mb-2 block text-xs font-medium text-zinc-400">
                  Subject <span className="text-zinc-600">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={updateField("subject")}
                  className="field"
                  placeholder="Entry-level IT role, internship, freelance project, or just hello"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-xs font-medium text-zinc-400">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={updateField("message")}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  className={`field resize-y ${errors.message ? "field-invalid" : ""}`}
                  placeholder="A little about you, the role or the project…"
                />
                {errors.message ? (
                  <p id="contact-message-error" className="mt-1.5 text-[11px] text-rose-300">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <button type="submit" disabled={status === "sending"} className="btn-primary w-full sm:w-auto">
                  <Send size={15} aria-hidden="true" />
                  {status === "sending" ? "Sending…" : "Send Message"}
                </button>
                <p className="text-[11px] leading-relaxed text-zinc-500 sm:max-w-[16rem] sm:text-right">
                  Go ahead, this sends your message to my inbox. I read every one.
                </p>
              </div>

              <div role="status" aria-live="polite" className="min-h-5">
                {status === "sent" ? (
                  <p className="text-xs text-emerald-300">
                    Thanks, your message was sent. I&rsquo;ll get back to you soon.
                  </p>
                ) : null}
                {status === "mailto" ? (
                  <p className="text-xs text-emerald-300">
                    Your email app should open now. If it didn&rsquo;t, write to{" "}
                    <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                      {profile.email}
                    </a>
                    .
                  </p>
                ) : null}
                {status === "error" ? (
                  <p className="text-xs text-rose-300">
                    {errorText || "Something went wrong sending the form."} You can also email{" "}
                    <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                      {profile.email}
                    </a>{" "}
                    directly.
                  </p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
