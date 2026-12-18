import AnimatedSection from '../common/AnimatedSection';
import {
  socials,
  socialLinkProps,
  inputClass,
  labelClass,
  useEnquiryForm,
  statusMessage,
  buttonLabel,
} from '../common/enquiry';

export default function ContactMini() {
  const { form, status, update, handleSubmit } = useEnquiryForm({
    name: '',
    email: '',
    message: '',
  });

  return (
    <section className="relative bg-[#0a0a0a] border-b border-white/[0.05]">
      <div className="px-6 md:px-10 py-24 md:py-28">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-24 items-center">
          {/* Intro */}
          <AnimatedSection direction="left">
            <h2 className="text-[clamp(2rem,4vw,3.2rem)] font-extralight text-white tracking-[-0.03em] leading-[0.98]">
              Let's talk.
            </h2>
            <p className="text-white/45 text-[14px] font-light leading-relaxed mt-4 max-w-[42ch]">
              Tell us about your building or fleet and we'll show you what Summit can do. Cleaner results, less water
              and less risk.
            </p>
            <div className="flex gap-2.5 mt-8">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  {...socialLinkProps(s.href)}
                  aria-label={s.label}
                  className="w-[40px] h-[40px] rounded-lg bg-white/[0.025] border border-white/[0.06] flex items-center justify-center text-white/45 hover:bg-white hover:text-black transition-all"
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d={s.path} /></svg>
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* Compact form */}
          <AnimatedSection direction="right">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="cm-name" className={labelClass}>Name</label>
                  <input id="cm-name" type="text" value={form.name} onChange={update('name')} placeholder="Your name" autoComplete="name" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="cm-email" className={labelClass}>Email</label>
                  <input id="cm-email" type="email" required value={form.email} onChange={update('email')} placeholder="you@company.co.nz" autoComplete="email" className={inputClass} />
                </div>
              </div>
              <div>
                <label htmlFor="cm-message" className={labelClass}>Message</label>
                <textarea id="cm-message" rows={2} required value={form.message} onChange={update('message')} placeholder="What can we help with?" className={`${inputClass} resize-none`} />
              </div>
              <button
                type="submit"
                disabled={status === 'sending'}
                className="group inline-flex items-center gap-3 bg-white text-black font-normal px-7 py-3 rounded-lg text-[14px] hover:bg-white/90 transition-colors disabled:opacity-60"
              >
                {buttonLabel(status)}
                {status === 'idle' && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="group-hover:translate-x-0.5 transition-transform">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                )}
              </button>
              {/* Announced to screen readers as well as shown, so the outcome
                  is never left to the button label alone. */}
              <p
                role="status"
                aria-live="polite"
                className={`text-[13px] font-light leading-relaxed ${
                  status === 'mailto' ? 'text-amber-200/70' : 'text-white/50'
                }`}
              >
                {statusMessage(status)}
              </p>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
