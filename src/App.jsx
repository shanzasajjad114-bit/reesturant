
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Menu from "./Pages/Menu";
import Gallery from "./Pages/Gallery";
import Contact from "./Pages/Contact";
import "./Components/Navbar.css";
import "./Components/Footer.css";
import "./App.css"

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
 <Route path="/" element={<Home />} />
       <Route path="/about" element={<About />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
