import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import Services from "@/components/Services";
import TechStack from "@/components/TechStack";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import OpenRoles from "@/components/OpenRoles";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="grain">
      <Navbar />
      <main>
        <Hero />
        <TrustBar />
        <Services />
        <TechStack />
        <Process />
        <Industries />
        <OpenRoles />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
