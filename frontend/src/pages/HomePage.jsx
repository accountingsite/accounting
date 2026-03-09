import Hero from '../components/Sections/Hero';
import Services from '../components/Sections/Services';
import About from '../components/Sections/About';
import BookkeepingCTA from '../components/Sections/BookkeepingCTA';
import Testimonials from '../components/Sections/Testimonials';
import Awards from '../components/Sections/Awards';
import LatestBlog from '../components/Sections/LatestBlog';
import FAQ from '../components/Sections/FAQ';
import Contact from '../components/Sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <About />
      <BookkeepingCTA />
      <Testimonials />
      <Awards />
      <LatestBlog />
      <Contact />
      <FAQ />
    </>
  );
}
