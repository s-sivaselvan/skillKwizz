import Banner from "@/components/banner";
import AuthenticateSkillsSection from "@/components/authenticate-skills-section";
import WhyChooseSection from "@/components/why-choose-section";
import LoginSection from "@/components/login-section";
import TestimonialsSection from "@/components/testimonials-section";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Four-slide Banner Carousel immediately below the navbar */}
      <Banner />

      {/* Rest of the content */}
      <div className="bg-white relative">
        <AuthenticateSkillsSection />
        <WhyChooseSection />
        <TestimonialsSection />
        <LoginSection />
      </div>
    </div>
  );
}
