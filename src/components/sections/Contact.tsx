"use client";

import { useState, type FormEvent } from "react";
import { Mail, Send, CheckCircle } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { personal } from "@/data/portfolio";

type FormState = { name: string; email: string; message: string };

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio contact from ${form.name}`
    );
    const body = encodeURIComponent(
      `Hi Omar,\n\n${form.message}\n\nBest regards,\n${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 5000);
  }

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const inputClass =
    "w-full px-4 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all text-sm";

  return (
    <section
      id="contact"
      className="py-20 md:py-28 bg-zinc-50 dark:bg-zinc-900/30"
      aria-label="Contact"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <AnimatedSection>
          <SectionHeading
            number="06"
            title="Get In Touch"
            subtitle="Have a project in mind, a question, or just want to say hello? My inbox is always open."
          />
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Left — info */}
          <AnimatedSection delay={0.1} className="space-y-6">
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              I&apos;m currently open to new opportunities. Whether you have
              an idea for a project or just want to chat about tech — feel
              free to reach out.
            </p>

            <a
              href={`mailto:${personal.email}`}
              className="inline-flex items-center gap-2.5 text-accent font-medium hover:underline underline-offset-4 text-sm group"
            >
              <Mail size={16} />
              {personal.email}
            </a>

            <div className="flex gap-3 pt-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-2 hover:border-accent hover:text-accent dark:hover:border-accent dark:hover:text-accent transition-colors"
              >
                <GitHubIcon size={15} /> GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700 rounded-xl px-4 py-2 hover:border-accent hover:text-accent dark:hover:border-accent dark:hover:text-accent transition-colors"
              >
                <LinkedInIcon size={15} /> LinkedIn
              </a>
            </div>
          </AnimatedSection>

          {/* Right — form */}
          <AnimatedSection delay={0.2}>
            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="flex flex-col items-center justify-center gap-3 py-16 text-center bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800"
                >
                  <CheckCircle className="text-accent" size={44} />
                  <p className="font-semibold text-zinc-900 dark:text-white">
                    Opening your email client…
                  </p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">
                    Looking forward to hearing from you!
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  noValidate
                >
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={set("name")}
                      className={inputClass}
                      placeholder="Your name"
                      autoComplete="name"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={set("email")}
                      className={inputClass}
                      placeholder="your@email.com"
                      autoComplete="email"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1.5"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={set("message")}
                      className={`${inputClass} resize-none`}
                      placeholder="What's on your mind?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-accent text-white py-3 rounded-xl font-medium text-sm hover:bg-accent-light transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    <Send size={15} />
                    Send Message
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
