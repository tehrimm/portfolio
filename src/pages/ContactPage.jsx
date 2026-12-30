import { useState } from 'react';
import { Sparkles, Check, Copy, Github, Linkedin } from 'lucide-react';
import { RedStringOfFate } from '../components/ui/RedStringOfFate';
import { FoldSend } from '../components/ui/FoldSend';
import { PROFILE } from '../data/profile';

export function ContactPage({ copiedEmail, onCopyEmail }) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [contactFeedback, setContactFeedback] = useState('');

  const handleSendNote = () => {
    setContactFeedback('Thank you! Your message has been folded and prepared.');
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <section className="relative py-16 sm:py-24 overflow-hidden animate-fade-in">
      <RedStringOfFate />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#ff2a4b] mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Red String of Fate
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Get in Touch
          </h1>
          <p className="text-zinc-400">
            Have an idea, internship opportunity, or collaboration in mind? Send a note below and I&apos;ll respond promptly.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Card */}
          <div className="lg:col-span-5 rounded-3xl border border-[#ff2a4b]/25 bg-[#0c0c12]/85 backdrop-blur-xl p-7 space-y-6">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
                Email
              </p>
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="text-white font-medium text-sm hover:underline"
                >
                  {PROFILE.email}
                </a>
                <button
                  onClick={onCopyEmail}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300"
                  title="Copy email"
                  aria-label="Copy email"
                >
                  {copiedEmail ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-1">
                Location
              </p>
              <p className="text-zinc-200 text-sm">
                {PROFILE.location} · {PROFILE.university}
              </p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 mb-3">
                Socials
              </p>
              <div className="flex gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-sm text-white"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-sm text-white"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Message Form + Fold Send CTA */}
          <div className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0c0c12]/85 backdrop-blur-xl p-7 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  value={contactForm.name}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60"
                />
              </div>
              <div>
                <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={contactForm.email}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60"
                />
              </div>
            </div>
            <div>
              <label className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                Message
              </label>
              <textarea
                rows={4}
                value={contactForm.message}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                placeholder="Tell me about your project or role..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60 resize-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <FoldSend label="Fold & Send Note" onSend={handleSendNote} />
              {contactFeedback && (
                <p className="text-xs font-mono text-emerald-400 animate-fade-in">
                  {contactFeedback}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
