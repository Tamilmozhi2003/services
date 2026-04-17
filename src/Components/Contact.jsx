import React, { useState, useEffect } from "react";
import "../assets/style/style.css";
import { Link } from "react-router-dom";
import  image1 from "../assets/images/i1.jpg";
import  image2 from "../assets/images/i2.jpg";
import  image3 from "../assets/images/i3.jpg";
import  image4 from "../assets/images/i4.jpg";
const Contact = () => {

return (
        <>

<section className="team-banner">
  <div className="overlay"></div>
  
  <div className="container text-center content">
    <h1 className="title text-white">Contact</h1>
    
  </div>
</section>


      <section className="contact-wrapper">

        {/* LEFT SIDE */}
        <div className="contact-left">

          <h2>Contact Information</h2>

          <div className="info-grid">

            <div className="info-box">
              <div className="icon">📞</div>
              <div>
                <h4>Phone Number :</h4>
                <p>+91 98765 43210</p>
                <p>+91 98765 43211</p>
              </div>
            </div>

            <div className="info-box">
              <div className="icon">✉️</div>
              <div>
                <h4>Email Address</h4>
                <p>help@reroof.com</p>
                <p>support@reroof.com</p>
              </div>
            </div>

            <div className="info-box">
              <div className="icon">📍</div>
              <div>
                <h4>Our Address</h4>
                <p>Bangalore, Karnataka</p>
                <p>India</p>
              </div>
            </div>

            <div className="info-box">
              <div className="icon">⏰</div>
              <div>
                <h4>Working Time</h4>
                <p>Sunday to Friday</p>
                <p>10 AM - 05 PM</p>
              </div>
            </div>

          </div>

          <h3 className="social-title text-center">Follow The Social Media:</h3>
          <p className="social-text text-center">
            Stay connected with us for updates and services.
          </p>

           <div className="socials fs-1">
            <span><img src={image1} alt="Instagram" /></span>
            <span><img src={image2} alt="LinkedIn" /></span>
            <span><img src={image3} alt="X" /></span>
            <span><img src={image4} alt="Facebook" /></span>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="contact-right">

          <h2>Get In Touch</h2>

          <form>
            <div className="form-row">
              <input type="text" placeholder="Name" />
              <input type="email" placeholder="Email" />
            </div>

            <div className="form-row">
              <input type="text" placeholder="Phone" />
              <input type="text" placeholder="Subject" />
            </div>

            <textarea placeholder="Message"></textarea>

            <button type="submit">Submit Now »</button>
          </form>

        </div>

      </section>

      {/* MAP - BANGALORE */}
      <div className="map-section">
        <iframe
          src="https://maps.google.com/maps?q=bangalore&t=&z=13&ie=UTF8&iwloc=&output=embed"
          title="Bangalore Map"
        ></iframe>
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
    )
}
export default Contact;