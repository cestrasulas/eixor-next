import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CompanySection from "@/components/CompanySection";
import SystemsSection from "@/components/SystemsSection";
import ExpansionSection from "@/components/ExpansionSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main className="bg-[#F5F1EA] text-[#0D1B34]">
      <Header />
      <Hero />
      <CompanySection />
      <SystemsSection />
      <ExpansionSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
