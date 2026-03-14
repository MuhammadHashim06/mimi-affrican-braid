import { Hero } from "../components/Hero";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { Services } from "../components/Services";
import { InstagramGallery } from "../components/InstagramGallery";
import { Testimonials } from "../components/Testimonials";

export function Home() {
  return (
    <>
      <Hero />
      <WhyChooseUs />
      <Services />
      <InstagramGallery />
      <Testimonials />
    </>
  );
}
