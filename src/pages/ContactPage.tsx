import { CheckCircle2, ChevronRight, Mail, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';

export function ContactPage() {
  const { t } = useI18n();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Tool Suggestion');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a brief message (at least 10 characters).');
      return;
    }

    setSubmitted(true);
  };

  return (
    <main>
      {/* Clean White Header Band */}
      <section className="bg-white pb-12 pt-10 sm:pb-16 sm:pt-14 dark:bg-[#0B1120]">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400"
          >
            <Link to="/" className="hover:text-slate-950 dark:hover:text-white">
              Tveezal Sutra
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-300 dark:text-slate-600" />
            <span className="text-slate-800 dark:text-slate-200">{t.contactUs}</span>
          </nav>

          <h1 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
            {t.contactUs}
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Have a tool suggestion, translation improvement, or bug report? Send us a quick note below.
          </p>
        </div>
      </section>

      {/* Spacious Soft-Gray Form Band */}
      <section className="border-t border-slate-200/70 bg-[#F4F7FB] py-14 sm:py-20 dark:border-slate-800/80 dark:bg-[#0F172A]/75">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm sm:p-10 dark:border-slate-800 dark:bg-slate-900">
            {submitted ? (
              <div className="py-8 text-center">
                <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#43A047] text-white shadow-sm">
                  <CheckCircle2 className="h-7 w-7" />
                </div>
                <h2 className="mt-5 font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                  Message received
                </h2>
                <p className="mx-auto mt-2.5 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  Thank you, {name.trim()}. Your note regarding{' '}
                  <strong className="font-semibold text-slate-900 dark:text-slate-200">
                    {topic}
                  </strong>{' '}
                  has been recorded for review.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setName('');
                    setEmail('');
                    setMessage('');
                    setSubmitted(false);
                  }}
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#1E88E5] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1976D2] cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Sharma"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E88E5] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1E88E5]/10 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-2 h-12 w-full rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E88E5] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1E88E5]/10 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="mt-2 h-12 w-full rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 text-sm text-slate-900 focus:border-[#1E88E5] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1E88E5]/10 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  >
                    <option value="Tool Suggestion">Tool Suggestion</option>
                    <option value="Bug Report">Bug Report</option>
                    <option value="Language & Translation">Language &amp; Translation</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-slate-700 dark:text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us which tool you were using or what you'd like to see added..."
                    className="mt-2 w-full rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1E88E5] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#1E88E5]/10 dark:border-slate-800 dark:bg-slate-950 dark:text-white"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-semibold text-[#E53935] dark:text-[#F87171]">
                    {error}
                  </p>
                )}

                <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                  <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Mail className="h-3.5 w-3.5" />
                    <span>hello@tveezalsutra.app</span>
                  </span>

                  <button
                    type="submit"
                    className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#1E88E5] px-6 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#1976D2] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Message</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
