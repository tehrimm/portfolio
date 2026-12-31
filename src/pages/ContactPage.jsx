import { useState } from 'react';
import { Check, Copy, Github, Linkedin } from 'lucide-react';
import { RedStringOfFate } from '../components/ui/RedStringOfFate';
import { FoldSend } from '../components/ui/FoldSend';
import { MarbledInkType } from '../components/ui/MarbledInkType';
import { PROFILE } from '../data/profile';

export function ContactPage({ copiedEmail, onCopyEmail, theme }) {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [contactFeedback, setContactFeedback] = useState('');

  const handleSendNote = () => {
    const subject = `Portfolio message from ${contactForm.name.trim()}`;
    const body = [
      `Name: ${contactForm.name.trim()}`,
      `Email: ${contactForm.email.trim()}`,
      '',
      'Message:',
      contactForm.message.trim(),
    ].join('\n');
    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: PROFILE.email,
      su: subject,
      body,
    });

    window.open(
      `https://mail.google.com/mail/?${params.toString()}`,
      '_blank',
      'noopener,noreferrer'
    );
    setContactFeedback(
      'Gmail should open in a new tab. Sign in if needed, review the draft, then press Send.'
    );
  };

  return (
    <section className="relative overflow-hidden pt-44 pb-36 sm:pt-28 sm:pb-24 lg:py-24 animate-fade-in">
      <RedStringOfFate variant="contact" />
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white mb-4">
            <MarbledInkType theme={theme}>Get in Touch</MarbledInkType>
          </h1>
          <p className="text-zinc-400">
            Have an idea, internship opportunity, or collaboration in mind? Send a note below and I&apos;ll respond promptly.
          </p>
        </div>

        <div className="grid max-w-[calc(100%-3rem)] mx-auto lg:max-w-none lg:grid-cols-12 gap-8 items-start">
          {/* Contact Info Card */}
          <div className="lg:col-span-5 rounded-3xl border border-[#ff2a4b]/25 bg-[#0c0c12]/55 backdrop-blur-xl p-7 space-y-6">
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
                  className="border-glow inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-sm text-white"
                >
                  <Github className="w-4 h-4" /> GitHub
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="border-glow inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/[0.1] text-sm text-white"
                >
                  <Linkedin className="w-4 h-4" /> LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Interactive Message Form + Fold Send CTA */}
          <form
            onSubmit={(event) => event.preventDefault()}
            className="lg:col-span-7 rounded-3xl border border-white/10 bg-[#0c0c12]/55 backdrop-blur-xl p-7 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactForm.name}
                  required
                  onChange={(e) =>
                    setContactForm({ ...contactForm, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={contactForm.email}
                  required
                  onChange={(e) =>
                    setContactForm({ ...contactForm, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60"
                />
              </div>
            </div>
            <div>
              <label htmlFor="contact-message" className="block font-mono text-[10px] uppercase tracking-wider text-zinc-400 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={contactForm.message}
                required
                maxLength={2000}
                onChange={(e) =>
                  setContactForm({ ...contactForm, message: e.target.value })
                }
                placeholder="Tell me about your project or role..."
                className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-white focus:outline-none focus:border-[#ff2a4b]/60 resize-none"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              <FoldSend
                label="Open Gmail Draft"
                sentLabel="Gmail draft ready"
                onSend={handleSendNote}
              />
              {contactFeedback && (
                <p role="status" className="text-xs font-mono text-emerald-400 animate-fade-in">
                  {contactFeedback}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
