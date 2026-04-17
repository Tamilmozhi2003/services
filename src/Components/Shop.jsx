import React from "react";
import "../assets/style/style.css";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "3D Illustration",
    price: "$33.00",
    rating: "4.9",
    badge: "New",
    img: "https://reroof-vue.netlify.app/assets/images/shop/shop-product-1-1.jpg"
  },
  {
    id: 2,
    name: "Sea Blue Metallic",
    price: "$50.00",
    rating: "5.0",
    img: "https://reroof-vue.netlify.app/assets/images/shop/shop-product-1-2.jpg"
  },
  {
    id: 3,
    name: "Blue Plastic Pipes",
    price: "$28.00",
    oldPrice: "$33.00",
    rating: "4.5",
    badge: "5% Off",
    img: "https://reroof-vue.netlify.app/assets/images/shop/shop-product-1-3.jpg"
  },
  {
    id: 4,
    name: "Close of hand tool",
    price: "$40.00",
    rating: "4.7",
    img: "https://pngimg.com/d/drill_PNG47.png"
  },
  {
    id: 5,
    name: "Corrugated Iron",
    price: "$60.00",
    rating: "5.0",
    badge: "New",
    img: "https://reroof-vue.netlify.app/assets/images/shop/shop-product-1-5.jpg"
  },
  {
    id: 6,
    name: "Green metal sheet",
    price: "$45.00",
    rating: "4.6",
    img: "https://reroof-vue.netlify.app/assets/images/shop/shop-product-1-6.jpg"
  },
  {
    id: 7,
    name: "Corrugated Red",
    price: "$55.00",
    rating: "4.8",
    img: "https://reroof-vue.netlify.app/assets/images/shop/shop-product-1-7.jpg"
  },
  {
    id: 8,
    name: "houses Metal tile",
    price: "$70.00",
    rating: "5.0",
    img: "https://static.vecteezy.com/system/resources/thumbnails/014/339/252/small_2x/red-roof-tiles-seamless-in-realistic-style-architectural-detail-for-building-design-colorful-illustration-png.png"
  },
  {
    id: 9,
    name: "Hand Tool",
    price: "$65.00",
    rating: "4.9",
    badge: "Hot",
    img: "https://reroof-vue.netlify.app/assets/images/shop/shop-product-1-4.jpg"
  }
];

const Products = () => {
  return (
<>

<section className="team-banner">
  <div className="overlay"></div>
  
  <div className="container text-center content">
    <h1 className="title text-white">Product</h1>
    
  </div>
</section>
    
    <div className="product-section">
      {products.map((item) => (
        <div className="product-card" key={item.id}>

          {/* BADGE */}
          {item.badge && <span className="badge">{item.badge}</span>}

          {/* IMAGE */}
          <div className="image-box">
            <img src={item.img} alt={item.name} />
          </div>

          {/* CONTENT */}
          <div className="product-content">
            <h3>{item.name}</h3>

            <div className="price-rating text-black">
              <div>
                {item.oldPrice && <span className="old">{item.oldPrice}</span>}
                <span className="price">{item.price}</span>
              </div>

              <div className="rating">
                ⭐ {item.rating}
              </div>
            </div>
          </div>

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

export default Products;