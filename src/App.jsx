import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./component/Navbar.jsx";
import Footer from "./component/Footer.jsx";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import Partnership from "./pages/Partnership.jsx";
import Sermons from "./pages/Sermons.jsx";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/partnership" element={<Partnership />} />
        <Route path="/sermons" element={<Sermons />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;
