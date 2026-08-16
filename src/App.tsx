import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import QuickInfo from "./components/QuickInfo";
import About from "./components/About";
import Facilities from "./components/Facilities";
import TrainingPrograms from "./components/TrainingPrograms";
import Team from "./components/Team";
import PersonalTraining from "./components/PersonalTraining";
import Membership from "./components/Membership";
import GymTimings from "./components/GymTimings";
import Gallery from "./components/Gallery";
import MembershipCTA from "./components/MembershipCTA";
import Location from "./components/Location";
import Contact from "./components/Contact";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

function App() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-gold focus:px-4 focus:py-2 focus:text-bg focus:font-semibold"
      >
        Skip to content
      </a>
      <Navbar />
      <main className="flex flex-col">
        <div className="order-1 lg:order-none">
          <Hero />
        </div>
        <QuickInfo />
        <div className="order-3 lg:order-none">
          <Membership />
        </div>
        <div className="order-4 lg:order-none">
          <GymTimings />
        </div>
        <div className="order-5 lg:order-none">
          <Team />
        </div>
        <div className="order-6 lg:order-none">
          <PersonalTraining />
        </div>
        <div className="order-7 lg:order-none">
          <TrainingPrograms />
        </div>
        <div className="order-8 lg:order-none">
          <Facilities />
        </div>
        <div className="order-9 lg:order-none">
          <About />
        </div>
        <div className="order-10 lg:order-none">
          <Gallery />
        </div>
        <div className="order-11 lg:order-none">
          <MembershipCTA />
        </div>
        <div className="order-12 lg:order-none">
          <Location />
        </div>
        <div className="order-[13] lg:order-none">
          <Contact />
        </div>
        <div className="order-[14] lg:order-none">
          <FinalCTA />
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}

export default App;
