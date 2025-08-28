import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import CallToAction from "./components/CallToAction";
import Footer from "./components/Footer";
import Button from "./components/Button";
import "./styles/App.css";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <AboutSection />
      <CallToAction />
      <Footer />
    
    </div>
  );
}


export default App;
