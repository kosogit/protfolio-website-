import { FormEvent, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { HERO_BANNER_IMAGE, PROFILE_INFO } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';
import { GitHubIcon, InstagramIcon, LinkedInIcon, XSocialIcon } from './SocialIcons';

interface ContactFormState {
  name: string;
  email: string;
  message: string;
}

export function ContactView() {
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submittedName, setSubmittedName] = useState<string | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const handleCopy = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedValue(value);
      window.setTimeout(() => {
        setCopiedValue((prev) => (prev === value ? null : prev));
      }, 1800);
    } catch {
      // Fallback silently if clipboard permission is unavailable
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmittedName(trimmedName);
    setForm({ name: '', email: '', message: '' });
  };

  const contactRows = [
    { type: 'Email', value: PROFILE_INFO.emails[0], href: `mailto:${PROFILE_INFO.emails[0]}` },
    { type: 'Email', value: PROFILE_INFO.emails[1], href: `mailto:${PROFILE_INFO.emails[1]}` },
    { type: 'Phone', value: PROFILE_INFO.phone, href: `tel:${PROFILE_INFO.phone}` },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 pb-4 space-y-8">
      {/* Matching Alpine Lookout Banner */}
      <section aria-label="Contact header">
        <div className="relative w-full h-[250px] sm:h-[290px] rounded-xl overflow-hidden border border-neutral-300 shadow-sm">
          <ResilientImage
            src={HERO_BANNER_IMAGE}
            alt="Painted alpine pine valley with wooden firewatch lookout tower"
            fallbackTitle="Contact Atul"
            priority
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/35 to-black/25"
            aria-hidden="true"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <h1 className="font-mono font-bold text-3xl sm:text-5xl tracking-tight text-white hero-title-shadow">
              Contact {PROFILE_INFO.firstName}
            </h1>
            <p className="mt-3 font-mono text-sm sm:text-base text-white/95 hero-subtitle-shadow">
              Get in touch with me via email or form below
            </p>
          </div>
        </div>
      </section>

      {/* Faithful 2-Column Layout matching Atul's Contact Page */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Contact Table, Quote Card, Social Links */}
        <div className="lg:col-span-5 min-w-0 flex flex-col gap-6">
          <div className="bg-white border border-neutral-300 rounded-md p-4 sm:p-6 min-w-0">
            <h2 className="font-mono font-bold text-xl sm:text-2xl text-[#181c20] mb-5">
              Contact Information
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse font-mono text-sm">
                <thead>
                  <tr className="bg-[#1f2428] text-white text-left">
                    <th className="py-2.5 px-3 font-bold border border-[#1f2428] w-[24%]">
                      Type
                    </th>
                    <th className="py-2.5 px-3 font-bold border border-[#1f2428]">Contact</th>
                  </tr>
                </thead>
                <tbody>
                  {contactRows.map((row) => {
                    const isCopied = copiedValue === row.value;
                    return (
                      <tr key={row.value}>
                        <td className="py-2.5 px-3 text-neutral-700 border border-neutral-200">
                          {row.type}
                        </td>
                        <td className="py-2.5 px-3 border border-neutral-200">
                          <div className="flex items-center justify-between gap-2">
                            <a
                              href={row.href}
                              className="text-[#181c20] hover:text-[#c93b3b] hover:underline break-all tabular-nums"
                            >
                              {row.value}
                            </a>
                            <button
                              type="button"
                              onClick={() => handleCopy(row.value)}
                              aria-label={`Copy ${row.value}`}
                              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] text-neutral-500 hover:text-[#181c20] rounded hover:bg-neutral-100 transition-colors shrink-0 cursor-pointer"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="w-3.5 h-3.5 text-[#181c20]" aria-hidden="true" />
                                  <span>Copied</span>
                                </>
                              ) : (
                                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white border border-neutral-300 rounded-md px-6 py-8 text-center">
            <p className="font-mono font-bold text-sm sm:text-[15px] leading-relaxed text-[#181c20]">
              {PROFILE_INFO.contactQuote}
            </p>
          </div>

          <div className="bg-white border border-neutral-300 rounded-md px-6 py-7 flex items-center justify-center gap-7">
            <a
              href={PROFILE_INFO.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#181c20] hover:bg-neutral-100 transition-colors"
            >
              <GitHubIcon className="w-5 h-5" />
            </a>
            <a
              href={PROFILE_INFO.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#181c20] hover:bg-neutral-100 transition-colors"
            >
              <LinkedInIcon className="w-5 h-5" />
            </a>
            <a
              href={PROFILE_INFO.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#181c20] hover:bg-neutral-100 transition-colors"
            >
              <InstagramIcon className="w-5 h-5" />
            </a>
            <a
              href={PROFILE_INFO.socials.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="inline-flex items-center justify-center w-10 h-10 rounded-md text-neutral-500 hover:text-[#181c20] hover:bg-neutral-100 transition-colors"
            >
              <XSocialIcon className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Right Column: Contact Form matching the screenshot's exact layout and SEND button */}
        <div className="lg:col-span-7 min-w-0 bg-white border border-neutral-300 rounded-md p-5 sm:p-8 flex flex-col justify-center">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono font-bold text-sm text-[#181c20] mb-2"
              >
                Your Name :
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={form.name}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, name: e.target.value }));
                  if (submittedName) setSubmittedName(null);
                }}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 font-mono text-sm text-[#181c20] bg-[#ececec] border border-neutral-700 rounded focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono font-bold text-sm text-[#181c20] mb-2"
              >
                Your Email :
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, email: e.target.value }));
                  if (submittedName) setSubmittedName(null);
                }}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 font-mono text-sm text-[#181c20] bg-[#ececec] border border-neutral-700 rounded focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono font-bold text-sm text-[#181c20] mb-2"
              >
                Your Message :
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={7}
                value={form.message}
                onChange={(e) => {
                  setForm((prev) => ({ ...prev, message: e.target.value }));
                  if (submittedName) setSubmittedName(null);
                }}
                placeholder="Tell me about your project or inquiry..."
                className="w-full px-3.5 py-3 font-mono text-sm text-[#181c20] bg-[#ececec] border border-neutral-700 rounded focus:bg-white transition-colors resize-y"
              />
            </div>

            {error ? (
              <p role="alert" className="font-mono text-xs sm:text-sm text-[#b3261e]">
                Notice: {error}
              </p>
            ) : null}

            {submittedName ? (
              <div
                role="status"
                className="border border-neutral-300 bg-[#f6f7f8] rounded-md px-4 py-3 font-mono text-xs sm:text-sm text-[#181c20]"
              >
                Message prepared for {PROFILE_INFO.brandName}. Thank you, {submittedName} — your note
                has been recorded.
              </div>
            ) : null}

            <div className="pt-2 flex justify-center">
              <button
                type="submit"
                className="px-14 py-2.5 font-mono text-xs sm:text-sm font-bold tracking-widest uppercase rounded border border-[#c93b3b] text-[#c93b3b] bg-white hover:bg-[#c93b3b] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
}
