import { useScrollReveal } from '../hooks/useScrollReveal';
import Hero from '../components/Hero';
import Services from '../components/Services';
import HowItWorks from '../components/HowItWorks';
import WhyUs from '../components/WhyUs';
import Brands from '../components/Brands';
import Testimonials from '../components/Testimonials';
import Contact from '../components/Contact';

export default function HomePage() {
  useScrollReveal();
  return (
    <>
      <Hero />
      <Services />
      <HowItWorks />
      <WhyUs />
      <Brands />
      <Testimonials />
      <Contact />
    </>
  );
}
