import React, { useState, useEffect } from "react";
import "../assets/style/style.css";
import { Link } from "react-router-dom";
import  image1 from "../assets/images/i1.jpg";
import  image2 from "../assets/images/i2.jpg";
import  image3 from "../assets/images/i3.jpg";
import  image4 from "../assets/images/i4.jpg";
const Home = () => {
const teamData = [
  {
    name: "Devon Lane",
    role: "Site Supervisor",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img2.jpg"
  },
  {
    name: "Cameron Williamson",
    role: "Project Manager",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img3.jpg"
  },
  {
    name: "Arlene McCoy",
    role: "Operations Manager",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img1.jpg"
  }, {
    name: "Kathryn Murphy",
    role: "Roof Installation Expert",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img4.jpg"
  },
  {
    name: "Bessie Cooper",
    role: "Roof Repair Technician",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img5.jpg"
  },
  {
    name: "Savannah Nguyen",
    role: "Site Supervisor",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img6.jpg"
  }


];

return (
    <>
  
<section className="team-banner">
  <div className="overlay"></div>
  
  <div className="container text-center content">
    <h1 className="title text-white">Team</h1>
    
  </div>
</section>
    
    <div className="team-section">

    
      <div className="team-container">
        {teamData.map((member, index) => (
          <div className="team-card text-black" key={index}>
            
            <img src={member.image} alt={member.name} />
    
            <div className="card-content">
              <h3>{member.name}</h3>
              <p>{member.role}</p>
    
             <div className="socials fs-1">
      <span><img src={image1} alt="Instagram" /></span>
      <span><img src={image2} alt="LinkedIn" /></span>
      <span><img src={image3} alt="X" /></span>
      <span><img src={image4} alt="Facebook" /></span>
    </div>
    
            </div>
    
          </div>
        ))}
      </div>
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
