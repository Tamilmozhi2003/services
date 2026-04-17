import React, { useState, useEffect } from "react";
import "../assets/style/style.css";
import { Link } from "react-router-dom";


const Home = () => {
/* ✅ COUNT STATE */
  const [count, setCount] = useState(0);

  /* ✅ COUNT EFFECT */
  useEffect(() => {
    let start = 0;
    const end = 9000; // target number

    const duration = 2000; // total time (2 sec)
    const stepTime = 20; // interval time
    const increment = end / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        start = end;
        clearInterval(timer);
      }

      setCount(Math.floor(start));
    }, stepTime);

    return () => clearInterval(timer);
  }, []);




useEffect(() => {
  let start = 0;
  const end = 9000; // target value (9k)

  const duration = 2000; // 2 seconds
  const increment = end / (duration / 20);

  const timer = setInterval(() => {
    start += increment;

    if (start >= end) {
      start = end;
      clearInterval(timer);
    }

    setCount(Math.floor(start));
  }, 20);

  return () => clearInterval(timer);
}, []);

    const features = [
  {
    icon: "https://cdn-icons-png.flaticon.com/512/69/69524.png",
    title: "Flawless Finish",
    subtitle: "Proofing"
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/1046/1046857.png",
    title: "Eagle Eye",
    subtitle: "Proof Reading"
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/1828/1828884.png",
    title: "Clear Text",
    subtitle: "Proof Reading"
  },
  {
    icon: "https://cdn-icons-png.flaticon.com/512/3076/3076404.png",
    title: "Pinnacle Proof",
    subtitle: "Readers"
  }
    ]
   const testimonials = [
      {
        id: 1,
        name: "Jennifer Garcia",
        role: "Marketing Director",
        stars: 5,
        text: "Perfect Proof Services transformed my documents with their meticulous attention to detail. Their is the our professionals proofreaders ensureds everything was error-free and then polished. Highly recommend for anyone",
        image: "https://randomuser.me/api/portraits/women/44.jpg"
      },
      {
        id: 2,
        name: "David Smith",
        role: "Project Manager",
        stars: 5,
        text: "Outstanding service! They really exceeded my expectations and delivered on time. The level of professionalism was exceptional from start to finish.",
        image: "https://randomuser.me/api/portraits/men/46.jpg"
      },
      {
        id: 3,
        name: "Emily Chen",
        role: "Architect",
        stars: 4,
        text: "Great experience working with this team. They provided thorough and accurate work, ensuring our project met all safety and quality standards.",
        image: "https://randomuser.me/api/portraits/women/65.jpg"
      }
    ];
  
    const [currentTestimonial, setCurrentTestimonial] = useState(0);
  
    const nextTestimonial = () => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    };
    const prevTestimonial = () => {
      setCurrentTestimonial((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };
  

 return (
    <>
<section className="team-banner">
  <div className="overlay"></div>
  
  <div className="container text-center content">
    <h1 className="title text-white">About Us</h1>
    
  </div>
</section>

  <div className="about-section">
        <div className="about-container">

          {/* LEFT */}
          <div className="about-images">
            <div className="image-wrapper">

              <img
                src="https://pottstownroofing.com/wp-content/uploads/2021/04/AdobeStock_284382532-scaled-1-2048x1367.jpeg"
                alt="Roofing Work"
                className="main-image"
              />

              <div className="overlay-image-wrapper">
                <img
                  src="https://media.gettyimages.com/id/2185402023/photo/man-with-hard-hat-standing-on-steps-inspecting-house-roof.jpg"
                  alt="Worker"
                  className="overlay-image"
                />
              </div>

              {/* ✅ COUNT BADGE */}
              <div className="projects-badge">
                <div className="badge-text">
                  <h2>
                    {count >= 9000
                      ? Math.floor(count / 1000) + "k+"
                      : count}
                  </h2>
                  <p>Complete Projects</p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT: CONTENT */}
          <div className="about-content">
            <span className="about-subtitle">// ABOUT US //</span>
            <h2 className="about-title">Your Home with Our Expert Roofing Services</h2>
            <p className="about-description">
              Safeguard your home with our reliable roofing services inspections repairs
              and installations, we ensure top-quality workmanship and materials for lasting
              protection.
            </p>
            
            <div className="about-features">
              <div className="feature-item">
                <span className="check-icon">✓</span> Expert & Professional
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span> High Quality Work
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span> Professional Approach
              </div>
              <div className="feature-item">
                <span className="check-icon">✓</span> Satisfaction Guarantee
              </div>
            </div>

            <button className="primary-btn about-btn">About Us »</button>
          </div>

        </div>
      </div>


 <div className="feature-section">
        {features.map((item, index) => (
          <div className="feature-box" key={index}>
            <div className="iconbox">
  <img src={item.icon} alt="icon" />
</div>
            
            <h3>{item.title}</h3>
            <p>{item.subtitle}</p>
          </div>
        ))}
      </div>

      {/* IMAGE SECTION */}
      <div className="feature-image">
        <img
          src="https://www.wernerroofing.com/Content/files/blog/roof-installation-process.jpg"
          alt="roof"
        />
      </div>
      <div className="work-section">

      {/* LEFT */}
      <div className="work-left">
        <p className="work-tag">// WORK PROCESS //</p>

        <h1 className="work-title">
          Get a Free Roof <br /> Inspection Today!
        </h1>

        <ul className="work-list">
          <li>Roof Flashing Repairs</li>
          <li>Chimney Flashing and Repairs</li>
          <li>Roof Insulation Services</li>
        </ul>
      </div>

      {/* RIGHT */}
      <div className="work-right">

        <p className="work-desc">
          Schedule a complimentary roof inspection with our experts.
          We provide detailed assessments and recommendations to keep
          your roof in top condition.
        </p>

        <ul className="work-list">
          <li>Smart Roof Monitoring Services</li>
          <li>Next-Gen Roofing Technologies</li>
          <li>Skyline Roof Solutions</li>
          <li>Apex Roofing Services</li>
          <li>Peak Performance Roofing</li> 
        </ul>
      </div>
    </div>

    <section class="newsletter-section text-center">
  <div class="container">
    
    <h1 class="title text-white">Subscribe to Our Newsletter</h1>
    
    <p class="subtitle">
      It is a long established fact that a reader will be distracted by the readable
      content of a page when looking at its layout
    </p>

    <div class="newsletter-box mx-auto">
      <form class="d-flex">
        <input type="email" class="form-control email-input" placeholder="Enter Your Email"/>
        <button type="submit" class="btn subscribe-btn">
          Subscribe Now »
        </button>
      </form>
    </div>

  </div>
</section>
{/* TESTIMONIAL SECTION */}
<div className="testimonial-wrapper m">
  {/* Background split: Top White, Bottom Image/Pattern */}
  <div className="testimonial-bg-bottom"></div>
  
  <div className="testimonial-container">
    {/* Left Image */}
    <div className="testimonial-left mb-5">
      <img src="https://reroof-vue.netlify.app/assets/images/testimonial/testimonials-v1-img4.jpg" alt="Worker" className="worker-img" />
    </div>

    {/* Right Content */}
    <div className="testimonial-right">
      <div className="testimonial-card">
        <div className="avatar-wrapper">
          <img 
            src={testimonials[currentTestimonial].image} 
            alt={testimonials[currentTestimonial].name} 
            className="avatar-img" 
          />
        </div>
        <div className="testimonial-content">
          <h3 className="testimonial-name">{testimonials[currentTestimonial].name}</h3>
          <p className="testimonial-role">{testimonials[currentTestimonial].role}</p>
          <div className="testimonial-stars">
             {"★".repeat(testimonials[currentTestimonial].stars)}
          </div>
          <p className="testimonial-text">
            {testimonials[currentTestimonial].text}
          </p>
        </div>
      </div>
      
      <div className="testimonial-arrows">
        <button onClick={prevTestimonial} className="arrow-btn">←</button>
        <button onClick={nextTestimonial} className="arrow-btn">→</button>
      </div>
    </div>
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