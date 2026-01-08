import Navbar from "./common/Navbar";
import Footer from "./common/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Testimonial from "./common/Testimonial";
import Portfolie from "./pages/Portfolie";
import Contact from "./pages/Contact";
import Services from "./pages/Services";

function App() {
  return (
   <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/Testimonial" element={<Testimonial />} />
        <Route path="/portfolie" element={<Portfolie />} />
        <Route path="/services" element={<Services />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
