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
        description="Commercial building washing with battery-electric machines that scrub the building instead of relying on water pressure. Up to 85% less water, zero emissions on site and no work at height. Backed by 40 years of JT Group experience."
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
