import Areas from "@/components/Areas";
import CameraRail from "@/components/CameraRail";
import CctvSection from "@/components/CctvSection";
import Emergency from "@/components/Emergency";
import EmergencyHelper from "@/components/EmergencyHelper";
import Faq from "@/components/Faq";
import Finds from "@/components/Finds";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import KnowYourDrain from "@/components/KnowYourDrain";
import MotionProvider from "@/components/MotionProvider";
import MobileCallBar from "@/components/MobileCallBar";
import Notes from "@/components/Notes";
import QuoteForm from "@/components/QuoteForm";
import Services from "@/components/Services";
import MotionLoader from "@/components/MotionLoader";
import Team from "@/components/Team";

export default function Home() {
  return (
    <MotionProvider>
      <MotionLoader />
      <Header />
      <CameraRail />
      <main>
        <Hero />
        <Services />
        <KnowYourDrain />
        <HowItWorks />
        <Emergency />
        <EmergencyHelper />
        <CctvSection />
        <Finds />
        <Team />
        <Areas />
        <Notes />
        <QuoteForm />
        <Faq />
      </main>
      <Footer />
      <MobileCallBar />
    </MotionProvider>
  );
}
