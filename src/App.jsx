import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Organizers from "./components/Organizers";
import Details from "./components/Details";
import Timeline from "./components/Timeline";
import Countdown from "./components/Countdown";
import WhyParticipate from "./components/WhyParticipate";
import Judging from "./components/Judging";
import Rewards from "./components/Rewards";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Registration from "./components/Registration";
import Footer from "./components/Footer";


function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Organizers />
        <Details />
        <Timeline />
<Countdown />
<WhyParticipate />
        <Judging />
        <Rewards />
        <FAQ />

        <Registration />

        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;