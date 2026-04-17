import React, { useEffect, useState } from "react";
import "./App.css";

import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import Pages from "./Components/pages";
import Service from "./Components/Service";
import About from "./Components/About";
import Blog from "./Components/Blog";
import Shop from "./Components/Shop";
import Contact from "./Components/Contact";

import { HashRouter, Routes, Route, useLocation } from "react-router-dom";

import Aos from "aos";
import "aos/dist/aos.css";


// 🔥 Spinner Controller Component
function Layout() {
  const location = useLocation();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      setLoading(false);
    }, 800); // spinner duration

    return () => clearTimeout(timer);
  }, [location]); // runs on every page change

  return (
    <>
      <Navbar />

      {/* Spinner */}
      {loading && (
  <div className="spinner-wrapper">
    <div className="glass-loader">
      
      <div className="roof"></div>
      <div className="house"></div>

      <p className="loading-text">Constructing Your Roof...</p>

    </div>
  </div>
)}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Blog" element={<Blog />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Pages" element={<Pages />} />
        <Route path="/Service" element={<Service />} />
        <Route path="/About" element={<About />} />
        <Route path="/Shop" element={<Shop />} />
      </Routes>
    </>
  );
}


// 🔥 Main App
function App() {
  useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);

  return (
    <HashRouter>
      <Layout />
    </HashRouter>
  );
}

export default App;