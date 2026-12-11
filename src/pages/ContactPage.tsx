import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PORTFOLIO_PROFILE } from '../data/portfolioData';
import {
  validateContactForm,
  type AppPage,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { PixelMailSprite } from '../components/PixelSprites';

interface ContactPageProps {
  onNavigate: (route: AppPage) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    topic: 'Product Design Role',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submittedNote, setSubmittedNote] = useState<ContactFormValues | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(values);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setSubmittedNote({ ...values });
    setValues({
      name: '',
      email: '',
      topic: 'Product Design Role',
      message: '',
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-28">
      <button
        type="button"
        onClick={() => onNavigate({ page: 'home' })}
        className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#525A55] dark:text-[#9CA6A0] hover:text-[#141816] dark:hover:text-[#F1F4F2] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Back to Home</span>
      </button>

      <header className="pb-8 border-b-2 border-[#181C1A] dark:border-[#333E47]">
        <div className="inline-flex items-center gap-2">
          <PixelMailSprite className="w-5 h-5 shrink-0" />
          <p className="font-mono text-xs text-[#2563EB] dark:text-[#60A5FA]">
            Connect · {PORTFOLIO_PROFILE.availability}
          </p>
        </div>
        <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#141816] dark:text-[#F1F4F2] text-balance">
          Let&apos;s build something thoughtful together.
        </h1>
        <p className="mt-3 text-base text-[#525A55] dark:text-[#B4BEB8] max-w-2xl leading-relaxed">
          Whether you are hiring a Senior Product Designer, refining a SaaS or fintech workflow, or exploring a fresh digital product, I would be glad to hear from you.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Direct Channels & Editable Socials */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card-sm">
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#525A55] dark:text-[#9CA6A0]">
              <Mail className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" aria-hidden="true" />
              <span>Direct Email</span>
            </div>
            <p className="mt-2 font-display font-semibold text-base text-[#141816] dark:text-[#F1F4F2] break-all">
              {PORTFOLIO_PROFILE.email}
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PORTFOLIO_PROFILE.email}`}
                className="font-pixel px-4 py-2 text-xs font-normal text-white bg-[#2563EB] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow"
              >
                Open Mail App
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="font-pixel inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-normal bg-[#F4F4F0] dark:bg-[#1E252A] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A] dark:border-[#3A464E] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#059669]" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="p-6 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47]">
            <h2 className="font-display font-bold text-lg text-[#141816] dark:text-[#F1F4F2]">
              Portfolio &amp; Social Profiles
            </h2>
            <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
              Editable profile links in portfolioData.ts
            </p>
            <div className="mt-4 divide-y divide-[#181C1A]/15 dark:divide-[#F1F4F2]/15">
              {PORTFOLIO_PROFILE.socialLinks
                .filter((item) => item.id !== 'email')
                .map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 flex items-center justify-between gap-3 text-sm font-medium text-[#141816] dark:text-[#F1F4F2] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    <div>
                      <p className="font-semibold">{link.label}</p>
                      <p className="font-mono text-xs text-[#525A55] dark:text-[#9CA6A0]">
                        {link.handle}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                ))}
            </div>
          </div>
        </div>

        {/* Right: Validated Contact Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 bg-white dark:bg-[#161B1F] border-2 border-[#181C1A] dark:border-[#333E47] pixel-card">
          {submittedNote ? (
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#047857] dark:text-[#34D399]">
                <Check className="w-4 h-4" aria-hidden="true" />
                <span>Message Prepared</span>
              </div>
              <h2 className="font-display font-bold text-2xl text-[#141816] dark:text-[#F1F4F2]">
                Thank you, {submittedNote.name}.
              </h2>
              <p className="text-sm text-[#525A55] dark:text-[#B4BEB8] leading-relaxed">
                Your inquiry regarding <span className="font-semibold text-[#141816] dark:text-[#F1F4F2]">{submittedNote.topic}</span> has been captured locally in this static preview. You can also reach out directly at{' '}
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}?subject=${encodeURIComponent(submittedNote.topic)}&body=${encodeURIComponent(submittedNote.message)}`}
                  className="text-[#2563EB] dark:text-[#60A5FA] underline"
                >
                  {PORTFOLIO_PROFILE.email}
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => setSubmittedNote(null)}
                className="font-pixel px-4 py-2 text-xs font-normal bg-[#141816] text-white dark:bg-[#F1F4F2] dark:text-[#0E1113] border-2 border-[#181C1A] cursor-pointer"
              >
                Send Another Note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div>
                <h2 className="font-display font-bold text-xl text-[#141816] dark:text-[#F1F4F2]">
                  Send a Message
                </h2>
                <p className="text-xs text-[#525A55] dark:text-[#9CA6A0] mt-1">
                  Share a role, project scope, or quick question.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-[#141816] dark:text-[#F1F4F2] mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={values.name}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Alex Morgan"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F0] dark:bg-[#0E1113] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A]/35 dark:border-[#333E47] focus:border-[#2563EB] focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-[#141816] dark:text-[#F1F4F2] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={values.email}
                    onChange={(e) => {
                      setValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="alex@company.com"
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F0] dark:bg-[#0E1113] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A]/35 dark:border-[#333E47] focus:border-[#2563EB] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-[#141816] dark:text-[#F1F4F2] mb-1.5"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={values.topic}
                  onChange={(e) =>
                    setValues((prev) => ({ ...prev, topic: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F0] dark:bg-[#0E1113] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A]/35 dark:border-[#333E47] focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="Product Design Role">Product Design Role</option>
                  <option value="Design Consulting / Freelance">Design Consulting / Freelance</option>
                  <option value="Design System Architecture">Design System Architecture</option>
                  <option value="General Hello">General Hello</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-[#141816] dark:text-[#F1F4F2] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={values.message}
                  onChange={(e) => {
                    setValues((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  placeholder="Tell me a bit about your product, team, or timeline..."
                  className="w-full px-3.5 py-2.5 text-sm bg-[#F4F4F0] dark:bg-[#0E1113] text-[#141816] dark:text-[#F1F4F2] border-2 border-[#181C1A]/35 dark:border-[#333E47] focus:border-[#2563EB] focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-[#DC2626] dark:text-[#F87171]">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="font-pixel inline-flex items-center gap-2 px-6 py-3 text-xs font-normal text-white bg-[#2563EB] hover:bg-[#1D4ED8] border-2 border-[#181C1A] dark:border-[#3A464E] pixel-btn-shadow cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
