import Navbar from '../layout/Navbar';
import PageTransition from '../layout/PageTransition';
import ScrollParticles from '../common/ScrollParticles';
import AnimatedSection from '../common/AnimatedSection';
import Seo from '../common/Seo';
import Photo from '../common/Photo';
import {
  socials,
  socialLinkProps,
  inputClass,
  labelClass,
  useEnquiryForm,
  statusMessage,
  buttonLabel,
} from '../common/enquiry';

export default function ContactPage() {
  const { form, status, update, handleSubmit } = useEnquiryForm({
    name: '',
    email: '',
    company: '',
    message: '',
  });

  return (
    <PageTransition>
      <Seo
        title="Contact"
        description="Talk to Summit BWT about commercial building wash powered by battery-electric technology. Tell us about your site or fleet and we'll show you what Summit can do — cleaner results, less water, less risk."
        path="/contact"
      />
      <ScrollParticles />
      <div className="relative z-[2] bg-[#0a0a0a] lg:h-screen lg:overflow-hidden">
        <Navbar />

        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] lg:h-screen">
          {/* Photo — full-height feature panel */}
          <AnimatedSection
            direction="left"
            className="order-1 lg:order-2 relative min-h-[240px] sm:min-h-[360px] lg:h-screen overflow-hidden"
          >
            <Photo
              src="/media/img/trade-founder.webp"
              alt="Summit BWT on site"
              sizes="(min-width: 1024px) 50vw, 100vw"
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover object-top lg:object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </AnimatedSection>

          {/* Content — enquiry */}
          <AnimatedSection className="order-2 lg:order-1 flex flex-col justify-center px-6 md:px-10 lg:px-16 py-14 lg:py-0 lg:h-screen">
            <div className="w-full max-w-[460px] lg:pt-[72px]">
              <p className="text-white/30 text-[10px] font-light uppercase tracking-[0.3em] mb-3">
                Contact
              </p>
              <h1 className="text-[clamp(2.25rem,4.5vw,3.5rem)] font-extralight text-white tracking-[-0.03em] leading-[0.95]">
                Let's talk.
              </h1>
              <p className="text-white/45 text-[14px] font-light leading-relaxed mt-4 mb-7">
                Ready to redefine your building maintenance? Tell us about your
                site or fleet and we'll show you what Summit can do.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className={labelClass}>Name</label>
                    <input id="name" type="text" value={form.name} onChange={update('name')} placeholder="Your name" autoComplete="name" className={inputClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClass}>Email</label>
                    <input id="email" type="email" required value={form.email} onChange={update('email')} placeholder="you@company.co.nz" autoComplete="email" className={inputClass} />
                  </div>
                </div>

                <div>
                  <label htmlFor="site" className={labelClass}>Company</label>
                  <input id="site" type="text" value={form.company} onChange={update('company')} placeholder="Your company" autoComplete="organization" className={inputClass} />
                </div>

                <div>
                  <label htmlFor="message" className={labelClass}>Message</label>
                  <textarea id="message" rows={2} required value={form.message} onChange={update('message')} placeholder="What can we help with?" className={`${inputClass} resize-none`} />
                </div>

                <div className="flex items-center justify-between gap-4 pt-1">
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

                  <div className="flex gap-2.5">
                    {socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        {...socialLinkProps(social.href)}
                        aria-label={social.label}
                        className="w-[40px] h-[40px] rounded-lg bg-white/[0.025] border border-white/[0.06] flex items-center justify-center text-white/45 hover:bg-white hover:text-black transition-all"
                      >
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                          <path d={social.path} />
                        </svg>
                      </a>
                    ))}
                  </div>
                </div>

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
            </div>
          </AnimatedSection>
        </div>
      </div>
    </PageTransition>
  );
}
