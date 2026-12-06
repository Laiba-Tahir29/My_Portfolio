import { FormEvent, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { PROFILE, SKILL_GROUPS } from '../data/portfolioData';

export function SkillsAndContact() {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [skillQuery, setSkillQuery] = useState('');
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [messageBody, setMessageBody] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [formError, setFormError] = useState('');

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !messageBody.trim()) {
      setFormStatus('error');
      setFormError('Please fill in your name, email address, and message.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${senderName.trim()}`);
    const body = encodeURIComponent(
      `From: ${senderName.trim()} (${senderEmail.trim()})\n\n${messageBody.trim()}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormStatus('sent');
    setFormError('');
  };

  const normalizedQuery = skillQuery.trim().toLowerCase();
  const visibleGroups = SKILL_GROUPS.filter(
    (group) => activeCategory === 'All' || group.category === activeCategory
  );

  const displayedSkills = visibleGroups.flatMap((group) =>
    group.items
      .filter((item) => !normalizedQuery || item.toLowerCase().includes(normalizedQuery))
      .map((item) => ({ name: item, category: group.category }))
  );

  const categoryTabs = ['All', ...SKILL_GROUPS.map((g) => g.category)];

  return (
    <>
      {/* Interactive Technical Skills Grid */}
      <section
        id="skills"
        className="py-16 md:py-20 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="font-serif italic text-base text-slate-500 dark:text-slate-400 mb-2">
                04. Technical Stack &amp; Tooling
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-slate-950 dark:text-white">
                Core Skills &amp; Stack
              </h2>
            </div>

            <div className="w-full lg:w-72">
              <label htmlFor="skill-filter" className="sr-only">
                Filter technical skills
              </label>
              <input
                id="skill-filter"
                type="search"
                value={skillQuery}
                onChange={(e) => setSkillQuery(e.target.value)}
                placeholder="Search skills (e.g. PyTorch, React)..."
                className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#111827] border border-slate-300 dark:border-slate-700 rounded-lg text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
              />
            </div>
          </div>

          {/* Interactive Category Tabs */}
          <div
            role="tablist"
            aria-label="Skill categories"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-200/70 dark:bg-[#111827] rounded-xl border border-slate-200 dark:border-slate-800 mb-8 w-fit max-w-full"
          >
            {categoryTabs.map((cat) => {
              const isActive = activeCategory === cat;
              const shortLabel =
                cat === 'AI / ML & Data Science'
                  ? 'AI & ML'
                  : cat === 'Tools & Infrastructure'
                  ? 'Tools'
                  : cat === 'Leadership & Soft Skills'
                  ? 'Soft Skills'
                  : cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] ${
                    isActive
                      ? 'bg-white dark:bg-[#1E293B] text-slate-950 dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {shortLabel}
                </button>
              );
            })}
          </div>

          {/* Visual Tile Grid */}
          {displayedSkills.length === 0 ? (
            <div className="py-12 text-center border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-[#111827]">
              <p className="text-sm text-slate-600 dark:text-slate-300 mb-3">
                No skills matched &ldquo;{skillQuery}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSkillQuery('');
                  setActiveCategory('All');
                }}
                className="text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] hover:text-[#1D4ED8] dark:hover:text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {displayedSkills.map((skill) => (
                <div
                  key={`${skill.category}-${skill.name}`}
                  className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#3B82F6] rounded-xl px-4 py-3 transition-all duration-200 hover:-translate-y-0.5 shadow-sm"
                >
                  <div className="text-sm font-medium text-slate-950 dark:text-white truncate">
                    {skill.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                    {skill.category}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <p className="font-serif italic text-base text-slate-500 dark:text-slate-400 mb-2">
                05. Collaboration &amp; Opportunities
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-slate-950 dark:text-white mb-4">
                Let&apos;s build something meaningful.
              </h2>
              <p className="text-[15px] text-slate-600 dark:text-slate-300 leading-relaxed mb-8">
                Open to ML research collaborations, AI engineering internships, and full-stack
                product builds.
              </p>

              <div className="space-y-4 pt-6 border-t border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-sm text-slate-800 dark:text-slate-200 min-w-0">
                    <Mail className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-medium hover:text-[#2563EB] dark:hover:text-[#60A5FA] truncate"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.email, 'email')}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 rounded-md transition-colors shrink-0"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-sm text-slate-800 dark:text-slate-200">
                    <Phone className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                    <a
                      href={`tel:${PROFILE.phone}`}
                      className="font-mono tabular-nums font-medium hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:text-slate-950 dark:hover:text-white bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-700 rounded-md transition-colors shrink-0"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
                  <MapPin className="w-4 h-4 text-slate-500 dark:text-slate-400 shrink-0" />
                  <span>{PROFILE.location}</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-6 text-sm font-medium text-slate-700 dark:text-slate-300">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                >
                  GitHub
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
                >
                  LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white dark:bg-[#111827] border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 space-y-5 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.08)] dark:shadow-[0_18px_42px_-14px_rgba(0,0,0,0.55)]"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="Dr. Amina Khan"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-300 dark:border-slate-700 rounded-lg text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="you@organization.com"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-300 dark:border-slate-700 rounded-lg text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={messageBody}
                    onChange={(e) => setMessageBody(e.target.value)}
                    placeholder="Share details about your project, internship role, or research collaboration..."
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F8FAFC] dark:bg-[#090D16] border border-slate-300 dark:border-slate-700 rounded-lg text-slate-950 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent resize-y"
                  />
                </div>

                {formStatus === 'error' && (
                  <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400">
                    {formError}
                  </p>
                )}

                {formStatus === 'sent' && (
                  <p role="status" className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                    Your email draft has been opened for {PROFILE.email}.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Opens directly in your default mail client.
                  </span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] dark:bg-[#3B82F6] dark:hover:bg-[#2563EB] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#111827]"
                  >
                    <Send className="w-4 h-4" />
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1120] py-8 transition-colors">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <p>© {new Date().getFullYear()} Laiba Tahir. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#top" className="hover:text-slate-950 dark:hover:text-white transition-colors">
              Back to Top
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-950 dark:hover:text-white transition-colors"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
