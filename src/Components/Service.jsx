import React, { useState } from "react";
import "../assets/style/style.css";
import { Link } from "react-router-dom";

const Home = () => {

  /* SERVICES DATA */
  const services = [
    {
      title: "Roofing Solutions",
      desc: "We deliver high-quality roofing solutions designed for durability and performance.",
      icon: "🏠"
    },
    {
      title: "Proof Services",
      desc: "Expert proofing services designed to prevent moisture and structural issues.",
      icon: "🏗️"
    },
    {
      title: "Clear Proofing",
      desc: "We provide top-quality roofing services tailored to meet the unique needs of our clients.",
      icon: "🛠️"
    },
    {
      title: "Roofing Masters",
      desc: "Master-level roofing services delivering precision and durability.",
      icon: "🪜"
    },
    {
      title: "Proof Flashing",
      desc: "Advanced flashing solutions to prevent water leakage and damage.",
      icon: "🔧"
    },
    {
      title: "Repairs Proofing",
      desc: "Professional repair services to restore and protect your property.",
      icon: "🏢"
    },
  ];

  /* STATE */
  const [expanded, setExpanded] = useState(null);

  /* TOGGLE FUNCTION */
  const toggleRead = (index) => {
    setExpanded(expanded === index ? null : index);
  };

  return (
    <>
      {/* ✅ TEAM BANNER */}
      <section className="team-banner">
        <div className="overlay"></div>

        <div className="container text-center content">
          <h1 className="title text-white">Services</h1>
        </div>
      </section>

      {/* ✅ SERVICES SECTION */}
      <div className="services-section mt-5">
        {services.map((item, index) => (
          <div className="service-card mt-3" key={index}>

            <div className="icon-box mt-3">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>
              {expanded === index
                ? item.desc +
                  " We ensure durability, safety, and premium quality materials for every project."
                : item.desc}
            </p>

            <span
              className="read-more"
              onClick={() => toggleRead(index)}
            >
              {expanded === index ? "Read Less ←" : "Read More →"}
            </span>

          </div>
        ))}
      </div>
      <footer className="footer">
      
            <div className="footer-container">
      
              {/* LEFT BOX */}
              <div className="footer-box highlight">
                <h2 className="logo">🏠 BuildPro</h2>
      
                <p>
                  We deliver reliable roofing and construction services
                  with modern technology and expert craftsmanship.
                </p>
      
                <h4>Working Hours</h4>
                <p>Monday - Saturday</p>
                <p>9:00 AM - 7:00 PM</p>
              </div>
      
              {/* ABOUT */}
              <div className="footer-box mt-3">
                <h3>Quick lines</h3>
                <ul>
               <li><Link to="/">Home</Link></li>
                       <li><Link to="/About">About Us</Link></li>
                       <li><Link to="/service">Service</Link></li>
                       <li><Link to="/Pages">Pages</Link></li>
                       <li><Link to="/Shop">Shop</Link></li>
                       <li><Link to="/Blog">Blog</Link></li>
                       </ul>
              </div>
      
              {/* SERVICES */}
              <div className="footer-box mt-3">
                <h3>Services</h3>
                <ul>
                  <li>Roof Installation</li>
                  <li>Leak Repair</li>
                  <li>Waterproofing</li>
                  <li>Metal Roofing</li>
                  <li>Inspection Services</li>
                </ul>
              </div>
      
              {/* CONTACT */}
              <div className="footer-box mt-3">
                <h3>Contact Info</h3>
                <p>📍 Bangalore, India</p>
                <p>📞 +91 98765 43210</p>
                <p>📧 support@buildpro.com</p>
      
               
              </div>
      
            </div>
      
            {/* BOTTOM BAR */}
            <div className="footer-bottom">
              <p>© 2026 BuildPro. All Rights Reserved.</p>
      
              <div className="footer-links">
                <span>Terms & Conditions</span>
                <span>Privacy Policy</span>
                <span>Contact Us</span>
              </div>
            </div>
      
          </footer>
    </>
  );
};

export default Home;
