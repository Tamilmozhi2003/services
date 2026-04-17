import React, { useState, useEffect } from "react";
import "../assets/style/style.css";
import { Link } from "react-router-dom";
import  image1 from "../assets/images/i1.jpg";
import  image2 from "../assets/images/i2.jpg";
import  image3 from "../assets/images/i3.jpg";
import  image4 from "../assets/images/i4.jpg";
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

 const statsData = [
    { value: 450, label: "Project Completed" },
    { value: 300, label: "Satisfied Client" },
    { value: 200, label: "Team Member" },
    { value: 100, label: "Award Winning" }
  ];

  const [counts, setCounts] = useState(statsData.map(() => 0));

  useEffect(() => {
    const duration = 2000; // total animation time
    const stepTime = 20;

    const timers = statsData.map((item, index) => {
      let start = 0;
      const increment = item.value / (duration / stepTime);

      return setInterval(() => {
        start += increment;

        setCounts((prev) => {
          const newCounts = [...prev];

          if (start >= item.value) {
            newCounts[index] = item.value;
          } else {
            newCounts[index] = Math.floor(start);
          }

          return newCounts;
        });

        if (start >= item.value) {
          clearInterval(timers[index]);
        }

      }, stepTime);
    });

    return () => timers.forEach((t) => clearInterval(t));
  }, []);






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
    }
  ];
const projectsData = [
  {
    id: 1,
    category: "Commercial",
    img: "https://cdn.pixabay.com/photo/2024/01/06/07/23/commercial-roofing-8490821_1280.jpg"
  },
  {
    id: 2,
    category: "Roofers",
    img: "https://roofsnap.com/wp-content/uploads/Roofer-Securing-Shingles-1024x539.jpg"
  },
  {
    id: 3,
    category: "Installations",
    img: "https://www.wernerroofing.com/Content/files/blog/roof-installation-process.jpg"
  },
  {
    id: 4,
    category: "Repairs",
    img: "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    category: "Commercial",
    img: "https://png.pngtree.com/thumb_back/fw800/background/20240522/pngtree-young-roofing-contractor-nailing-shingles-on-a-roof-high-above-the-image_15667784.jpg"
  },
  {
    id: 6,
    category: "Commercial",
    img: "https://ezcontractor.net/wp-content/uploads/2020/01/commercial-roofing-services-ohio-scaled.jpg"
  },
  {
    id: 7,
    category: "Roofers",
    img: "https://waglersteel.b-cdn.net/wp-content/uploads/Overlapping-metal-panels-making-up-a-new-metal-roof-on-a-house-1400x787.jpg"
  },
   {
    id: 8,
    category: "Installations",
    img: "https://sjonesroofing.co.uk/wp-content/uploads/2024/07/comprehensive_roofing_installation_guide.jpg"
  },
   {
    id: 9,
    category: "Repairs",
    img: "https://evobuild.com.au/wp-content/uploads/2022/11/roofs-1.jpg"
  },
];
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
];
const teamData = [
  {
    name: "Devon Lane",
    role: "Project Manager",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img2.jpg"
  },
  {
    name: "Cameron Williamson",
    role: "Roof Repair Technician",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img3.jpg"
  },
  {
    name: "Arlene McCoy",
    role: "Construction Manager",
    image: "https://reroof-vue.netlify.app/assets/images/team/team-v1-img1.jpg"
  }
];



const categories = ["All", "Commercial", "Roofers", "Installations", "Repairs"];


  const [active, setActive] = useState("All");

  const filteredData =
    active === "All"
      ? projectsData
      : projectsData.filter((item) => item.category === active);
  /* STATES */
  const [expanded, setExpanded] = useState(null);
  const [wordIndex, setWordIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);

  const words = ["Solutions", "Services", "Experts", "Contractors"];

  const images = [
    "https://tse1.mm.bing.net/th/id/OIP.l76eglEv0lUaY3jNFU2WdQHaEK",
    "https://www.pscpdx.com/wp-content/uploads/2023/03/Roofing-Contractors-Sherwood-OR.jpg",
    "https://png.pngtree.com/thumb_back/fw800/background/20240522/pngtree-young-roofing-contractor-nailing-shingles-on-a-roof-high-above-the-image_15667784.jpg"
  ];

  /* TESTIMONIAL DATA */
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

  /* WORD CHANGE */
  useEffect(() => {
    const wordInterval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2000);

    return () => clearInterval(wordInterval);
  }, []);

  /* IMAGE CHANGE */
  useEffect(() => {
    const imageInterval = setInterval(() => {
      setImageIndex((prev) => (prev + 1) % images.length);
    }, 2000);

    return () => clearInterval(imageInterval);
  }, []);

  /* TOGGLE READ */
  const toggleRead = (index) => {
    setExpanded(expanded === index ? null : index);
  };
const items = document.querySelectorAll(".faq-item");

items.forEach(item => {
  item.addEventListener("click", () => {

    // Close all
    items.forEach(i => {
      i.classList.remove("active");
      i.querySelector(".icon").innerText = "+";
    });

    // Open clicked
    item.classList.add("active");
    item.querySelector(".icon").innerText = "−";

  });
});

  return (
    <>
      {/* HERO SECTION */}
      <div
        className="hero"
        style={{
          backgroundImage: `url(${images[imageIndex]})`,
        }}
      >
        <div className="hero-overlay"></div>

        <div className="hero-container">

          {/* LEFT */}
          <div className="hero-content">
            <h1 className="hero-title">
              Quality Roofing <br />
              <span className="dynamic-word">
                {words[wordIndex]}
              </span>
            </h1>

            <p className="hero-subtitle">
              Roofing is a crucial aspect of any building providing protection against the elements.
            </p>

            <button className="primary-btn">About Us »</button>
          </div>

          {/* RIGHT FORM */}
          <div className="hero-form-wrapper">
            <div className="form-card">
              <h3>Request A Free Estimate</h3>

              <form onSubmit={(e) => e.preventDefault()}>
                <input type="text" placeholder="Your Name" />
                <input type="email" placeholder="Email Address" />

                <input
                  type="text"
                  placeholder="Inspection Date"
                  onFocus={(e) => (e.target.type = "date")}
                  onBlur={(e) => (e.target.type = "text")}
                />

                <div className="select-wrapper">
                  <select>
                    <option>Your Location</option>
                    <option>New York</option>
                    <option>Los Angeles</option>
                    <option>Chicago</option>
                  </select>
                </div>

                <button type="submit" className="primary-btn">
                  Make An Appointment »
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>

      {/* SERVICES SECTION */}
      <div className="services-section mt-5">
        {services.map((item, index) => (
          <div className="service-card" key={index}>

            <div className="icon-box">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>
              {expanded === index
                ? item.desc + " We ensure durability, safety, and premium quality materials for every project."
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


    <div className="projects-section">

      <h2 className="title">
        Comprehensive Roof Maintenance <br /> and Inspections
      </h2>

      {/* FILTER BUTTONS */}
      <div className="filter-buttons">
        {categories.map((cat, index) => (
          <button
            key={index}
            className={active === cat ? "active" : ""}
            onClick={() => setActive(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* IMAGE GRID */}
      <div className="projects-grid">
        {filteredData.map((item) => (
          <div className="project-card" key={item.id}>
            <img src={item.img} alt="project" />
          </div>
        ))}
      </div>

    </div>
 
      {/* TOP BLUE SECTION */}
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


{/* TESTIMONIAL SECTION */}
<div className="testimonial-wrapper m">
  {/* Background split: Top White, Bottom Image/Pattern */}
  <div className="testimonial-bg-bottom"></div>
  
  <div className="testimonial-container">
    {/* Left Image */}
    <div className="testimonial-left mb-5">
      <img src="https://m-mcorp.com/wp-content/uploads/2024/07/roofing-man-914x1024.png" alt="Worker" className="worker-img" />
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



{/* TEAM SECTION */}
<div className="team-section">
  <h2 className="team-title">Our Team</h2>
<h2 className="title">
       Expert Fast and Reliable Roofing
             Services Members
      </h2>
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

 <div class="faq-section">

  <div class="faq-left">

    <h5>// FAQ //</h5>
    <h1>Do You Have Any<br/>Question Please?</h1>

    <div class="faq-item active">
      <div class="faq-question text-black">
        <span class="icon">−</span>
        How can I track my shipment?
      </div>
      <div class="faq-answer text-black">
        It is recommended to inspect your roof at least twice a year.
      </div>
    </div>

    <div class="faq-item">
      <div class="faq-question text-black">
        <span class="icon">+</span>
        How long does a roof replacement?
      </div>
      <div class="faq-answer text-black">
        Answer content goes here...
      </div>
    </div>

    <div class="faq-item text-black">
      <div class="faq-question">
        <span class="icon">+</span>
        Why does a roof install take?
      </div>
      <div class="faq-answer text-black">
        Answer content goes here...
      </div>
    </div>

  </div>

 
  <div class="faq-right">

    <div class="stat-card">
     
      <h2>450+</h2>
      <p>Project Completed</p>
    </div>

    <div class="stat-card">
      <h2>300+</h2>
      <p>Satisfied Client</p>
    </div>

    <div class="stat-card">
      <h2>200+</h2>
      <p>Team Member</p>
    </div>

    <div class="stat-card">
      <h2>100+</h2>
      <p>Award Winning</p>
    </div>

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
<section class="news-section py-5">
  <div class="container">
    <h2 className="team-title text-center">Latest News</h2>
<h2 className="title text-center">
       Latest updates on roofing services, repairs, and innovations.
      </h2>
    <div class="row g-4">

   
      <div class="col-md-4">
        <div class="news-card">
          <div class="image-box">
            <img src="https://reroof-vue.netlify.app/assets/images/blog/blog-v1-img1.jpg" alt=""/>
            <span class="date-badge">27 March</span>
          </div>
          <div class="content">
            <h5>Severe Weather Causes Widespread Damage</h5>
            <a href="#">Read More »</a>
          </div>
        </div>
      </div>

   
      <div class="col-md-4">
        <div class="news-card">
          <div class="image-box">
            <img src="https://reroof-vue.netlify.app/assets/images/blog/blog-v1-img2.jpg" alt=""/>
            <span class="date-badge">22 August</span>
          </div>
          <div class="content">
            <h5>Major Sports Event Postponed Due to Health</h5>
            <a href="#">Read More »</a>
          </div>
        </div>
      </div>

      <div class="col-md-4">
        <div class="news-card">
          <div class="image-box">
            <img src="https://reroof-vue.netlify.app/assets/images/blog/blog-v1-img3.jpg" alt=""/>
            <span class="date-badge">15 May</span>
          </div>
          <div class="content">
            <h5>Innovative Startup Disrupts Traditional Market</h5>
            <a href="#">Read More »</a>
          </div>
        </div>
      </div>

    </div>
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

export default Home;