import Navbar from '../layout/Navbar';
import Hero from './Hero';
import HomeTabs from './HomeTabs';
import OverviewSection from './OverviewSection';
import GalleryWheel from './GalleryWheel';
import TrustedBy from './TrustedBy';
import MachinesSummary from './MachinesSummary';
import Impact from './Impact';
import ContactMini from './ContactMini';
import Footer from '../layout/Footer';
import PageTransition from '../layout/PageTransition';
import ScrollParticles from '../common/ScrollParticles';
import Seo from '../common/Seo';

export default function Homepage() {
  return (
    <PageTransition>
      <Seo
        description="Commercial building wash powered by battery-electric technology that physically scrubs the building rather than relying on water volume — up to 85% less water than conventional methods, zero on-site emissions, and no work at height. Backed by 40 years of JT Group experience."
        path="/"
      />
      <ScrollParticles />
      <div className="relative z-[2]">
        <Navbar />
        <Hero />
        <HomeTabs />
        <OverviewSection />
        <GalleryWheel />
        <TrustedBy />
        <MachinesSummary />
        <Impact />
        <ContactMini />
        <Footer />
      </div>
    </PageTransition>
  );
}
