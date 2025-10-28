import Contact02Page from "@/components/contact-02/contact-02";
import FAQ04 from "@/components/faq-04/faq-04";
import Features01Page from "@/components/features-01/features-01";
import Features04Page from "@/components/features-04/features-04";
import Footer04Page from "@/components/footer-04/footer-04";
import Hero from "@/components/hero-04/hero-04";
import Stats01Page from "@/components/stats-01/stats-01";
import Team05Page from "@/components/team-05/team-05";
import Testimonial05 from "@/components/testimonial-05/testimonial-05";

export default function Home() {
  return (
    <>
      <Hero />
      <Features01Page />
      <Features04Page />
      <Testimonial05 />
      <FAQ04 />
      <Stats01Page />
      <Team05Page />
      <Contact02Page />
      <Footer04Page />
    </>
  );
}
