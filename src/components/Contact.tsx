import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Mail, Send, MapPin, CheckCircle, Copy } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal } from "../data/personal";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "Hire Me",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", subject: "Hire Me", message: "" });
    }, 3000);
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 grid md:grid-cols-12 gap-6 items-end"
        >
          <div className="md:col-span-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs text-[#58A6FF] tracking-[0.2em] uppercase">
                06 — Contact
              </span>
              <div className="h-px flex-1 max-w-[60px] bg-white/10" />
            </div>
            <h2 className="font-display text-4xl md:text-6xl font-bold text-[#F5F7FA] tracking-[-0.03em] leading-[0.95]">
              Let's build <span className="gradient-text-accent">together.</span>
            </h2>
          </div>
          <p className="md:col-span-4 text-[#9CA3AF] text-[15px] leading-relaxed">
            Open to full-stack roles, backend engineering, and embedded systems
            projects. Direct line below — no formality needed.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-4">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-3"
          >
            <div className="p-6 rounded-2xl glass relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#58A6FF]/10 blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-3">
                  <Mail className="w-4 h-4 text-[#58A6FF]" />
                  <span className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest">
                    Direct Line
                  </span>
                </div>
                <div className="font-mono text-sm text-[#F5F7FA] mb-4 break-all">
                  {personal.email}
                </div>
                <button
                  onClick={copyEmail}
                  className="w-full px-4 py-2.5 rounded-lg bg-[#F5F7FA] text-[#05070A] hover:bg-white transition flex items-center justify-center gap-2 text-sm font-semibold"
                >
                  {copied ? (
                    <>
                      <CheckCircle className="w-4 h-4 text-[#58A6FF]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy email
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-5 rounded-2xl glass flex items-center gap-4 hover:border-white/20 transition">
              <div className="w-10 h-10 rounded-lg bg-[#58A6FF]/10 border border-[#58A6FF]/20 flex items-center justify-center text-[#58A6FF]">
                <MapPin className="w-4 h-4" />
              </div>
              <div>
                <div className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest mb-0.5">
                  Based in
                </div>
                <div className="text-[#F5F7FA] font-medium text-sm">
                  {personal.locationEmoji} {personal.location} · Remote
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <a
                href={personal.github}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl glass hover:border-[#58A6FF]/30 transition-all group"
              >
                <GithubIcon className="w-4 h-4 text-[#58A6FF] mb-2" />
                <div className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest">
                  GitHub
                </div>
                <div className="text-sm text-[#F5F7FA] font-mono">@codex11-svg</div>
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="p-4 rounded-2xl glass hover:border-[#58A6FF]/30 transition-all group"
              >
                <LinkedinIcon className="w-4 h-4 text-[#58A6FF] mb-2" />
                <div className="text-[10px] font-mono text-[#6B7280] uppercase tracking-widest">
                  LinkedIn
                </div>
                <div className="text-sm text-[#F5F7FA] font-mono">Nihal</div>
              </a>
            </div>

            <div className="p-5 rounded-2xl glass border-[#58A6FF]/20">
              <div className="flex items-center gap-2 mb-3">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C7F284] opacity-60" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#C7F284]" />
                </span>
                <span className="text-[10px] font-mono text-[#C7F284] uppercase tracking-widest">
                  Available now
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {personal.domains.map((d) => (
                  <span
                    key={d}
                    className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-[#0A0D14] border border-white/5 text-[#9CA3AF]"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3 p-6 rounded-2xl glass relative"
          >
            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-[#6B7280] mb-2 uppercase tracking-widest">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0D14] border border-white/10 text-[#F5F7FA] focus:outline-none focus:border-[#58A6FF]/60 transition font-mono text-sm"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-[#6B7280] mb-2 uppercase tracking-widest">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-lg bg-[#0A0D14] border border-white/10 text-[#F5F7FA] focus:outline-none focus:border-[#58A6FF]/60 transition font-mono text-sm"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#6B7280] mb-2 uppercase tracking-widest">
                  Intent
                </label>
                <div className="flex flex-wrap gap-2">
                  {["Hire Me", "Collaborate", "Backend", "Embedded", "Say Hi"].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setFormState({ ...formState, subject: s })}
                      className={`px-3 py-1.5 rounded-md text-xs font-mono transition ${
                        formState.subject === s
                          ? "bg-[#F5F7FA] text-[#05070A] font-semibold"
                          : "bg-[#0A0D14] border border-white/10 text-[#9CA3AF] hover:text-[#F5F7FA] hover:border-white/20"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-[#6B7280] mb-2 uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  required
                  rows={6}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#0A0D14] border border-white/10 text-[#F5F7FA] focus:outline-none focus:border-[#58A6FF]/60 transition resize-none font-mono text-sm"
                  placeholder="Hi Nihal, I'd like to talk about..."
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full py-3.5 rounded-lg bg-[#F5F7FA] text-[#05070A] font-semibold hover:bg-white transition flex items-center justify-center gap-2 disabled:bg-[#58A6FF]"
              >
                {submitted ? (
                  <>
                    <CheckCircle className="w-4 h-4" />
                    Message sent
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send message
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
