import AnimatedSection from '../common/AnimatedSection';

const clients = [
  { name: 'Auckland Airport', logo: '/media/logos/auckland-airport.svg' },
  // Two-tone logo (yellow ribbon + dark knockout text) — brightness-0 invert flattens
  // both to the same white and hides the lettering. grayscale keeps the ribbon/text
  // contrast so it reads, in black & white.
  { name: 'Wellington Airport', logo: '/media/logos/wellington-airport.svg', grayscale: true },
  { name: 'Hnry Stadium', logo: '/media/logos/hnry-stadium.png' },
];

export default function TrustedBy() {
  return (
    <section className="relative bg-[#050505] border-b border-white/[0.05]">
      <div className="px-6 md:px-10 py-16 md:py-20">
        <div className="max-w-[1200px] mx-auto">
          <AnimatedSection>
            <p className="text-white/40 text-[10px] font-light uppercase tracking-[0.3em] mb-8">Trusted By</p>
            <div className="flex flex-wrap items-center gap-x-16 gap-y-10">
              {clients.map((client) => (
                <img
                  key={client.name}
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  decoding="async"
                  className={`h-[30px] md:h-[34px] w-auto object-contain transition-opacity duration-300 ${
                    client.grayscale
                      ? 'grayscale opacity-60 hover:opacity-90'
                      : 'brightness-0 invert opacity-40 hover:opacity-70'
                  }`}
                />
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
