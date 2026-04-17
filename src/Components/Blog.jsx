import React from "react";
import "../assets/style/style.css";
import { Link } from "react-router-dom";

const Blog = () => {
  const blogData = [
    {
      date: "31 December, 2024",
    
      title: "Your Shelter, Our Commitment",
      description: "We deliver reliable roofing solutions built for strength and durability.ensures precision in every project we handle.",
      image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img2.jpg"
    },
    {
      date: "28 November, 2024",
     
      title: "Quality Materials for Roofing",
      description: "Using high-quality roofing materials ensures long-lasting protection and durability. shingles to metal and tile.",
      image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img3.jpg"
    },
    {
      date: "15 October, 2024",
   
      title: "How to Maintain Your Roof",
      description: "Check your roof at least twice a year for damaged shingles, cracks, or leaks. Early detection helps prevent costly repairs.",
      image: "https://www.skqualityroofing.com/wp-content/uploads/2025/06/long-shot-man-working-roof-scaled.jpg"
    },
    {
      date: "05 September, 2024",
    
      title: "Top 5 Roofing Trends in 2024",
      description: "Eco-friendly roofing is becoming a top priority for homeowners. Materials like recycled shingles, green roofs, and solar tiles.",
      image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img6.jpg"
    },
    {
      date: "09 june, 2024",
    
      title: "Protecting What Matters Most",
      description: "Protecting what matters most starts with a strong and reliable roofWe deliver durable solutions built to withstand every season."
,
      image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img4.jpg"
    }
  ];

  return (
    <>
      <section className="team-banner">
        <div className="overlay"></div>
        <div className="container text-center content">
          <h1 className="title text-white">Blog</h1>
        </div>
      </section>

      <section className="blog-section" style={{ padding: '60px 0', background: '#f5f5f5' }}>
        <div className="blog-grid">
          {blogData.map((post, index) => (
            <div className="news-card" key={index}>
              <div className="image-box">
                <img src={post.image} alt={post.title} />
                <div className="date-badge text-center">{post.date}</div>
              </div>
              <div className="content">
                <div className="meta-info" style={{ color: '#888', marginBottom: '10px', fontSize: '14px' }}>
                  
                </div>
                <h5 style={{ fontSize: '24px', margin: '15px 0' }}><a href="#" style={{ color: '#0b1c2c', textDecoration: 'none' }}>{post.title}</a></h5>
                <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '20px' }}>{post.description}</p>
                <div style={{ borderTop: '1px solid #eee', paddingTop: '15px' }}>
                    <a href="#" style={{ fontWeight: 'bold', textDecoration: 'none', color: '#0b1c2c' }}>
                        Read More <span style={{ color: '#ff1e2d' }}>→</span>
                    </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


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

export default Blog;