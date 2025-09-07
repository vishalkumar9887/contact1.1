import React, { useState } from "react";
import "./ContactForm.css";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [openFAQ, setOpenFAQ] = useState(null); // ✅ Track kaun sa FAQ open hai

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for your message! We will get back to you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  // ✅ FAQs array
  // const faqs = [
  //   {
  //     question: 'How can I track my order?',
  //     answer: 'You can track your order by logging into your account and viewing your order history.'
  //   },
  //   {
  //     question: 'What is your return policy?',
  //     answer: 'We offer a 30-day return policy for all unused products in their original packaging.'
  //   },
  //   {
  //     question: 'Do you offer international shipping?',
  //     answer: 'Yes, we ship to over 50 countries worldwide. Shipping costs vary by destination.'
  //   },
  //   {
  //     question: 'How can I contact customer support?',
  //     answer: 'You can reach our customer support team via email at support@phaton.com or by calling 1-800-555-0199.'
  //   }
  // ];

  return (
    <div className="contact-page">
      {/* ✅ Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          {/* Logo */}
          <div className="logo">Phaton</div>

          {/* Menu */}
          <ul className="nav-menu">
            <li className="nav-item">
              <a href="/">Home</a>
            </li>
            <li className="nav-item">
              <a href="/shop">About</a>
            </li>
            <li className="nav-item">
              <a href="/about">Privacy</a>
            </li>
          </ul>

          {/* Right Side (Icons) */}
          <div className="nav-icons">
            <span className="icon bell">🔔</span>
            <span className="icon user">User</span>
            <p>userr***@phaton.com</p>
          </div>
        </div>
      </nav>

      {/* ✅ Banner */}
      <div className="contact-banner">
       
         <img src="/image.png" alt="Contact Us Banner" className="banner-img" />
         <div className="banner-overlay">
        <h1>Contact Us</h1>
        <p>We're here to help you succeed with our digital products and services</p>
        
        </div>
      </div>

      {/* ✅ Contact Form + Info Box */}
      <div className="contact-box">
        {/* Left Side Form */}
        <div className="form-box">
          <h3>📨 Get in Touch</h3>
          <p className="form-subtitle">
            Choose your inquiry type and we'll connect you with the right team
            member
          </p>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <input
                type="text"
                name="name"
                placeholder="Your name"
                
                value={formData.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-row">
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
              />
              <input
                type="text"
                name="subject"
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            <textarea
              name="message"
              rows="5"
              cols="65"
              style={{ backgroundColor: "white" }}
              placeholder="Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>

            <button type="submit" className="submit-btn">
              Send Message
            </button>
          </form>
        </div>

        {/* Right Side Info */}
        <div className="info-box">
          <h3>Contact Information</h3>
          <div className="info-item">
            <strong>📧 Email Support</strong>
            <p>support@phaton.com</p>
            <small>General inquiries & support</small>
          </div>
          <div className="info-item">
            <strong>📞 Phone Support</strong>
            <p>+1 (555) 123-4567</p>
            <small>Mon-Fri, 9AM–6PM PST</small>
          </div>
          <div className="info-item">
            <strong>📍 Headquarters</strong>
            <p>123 Digital Avenue</p>
            <p>San Francisco, CA 94105</p>
            <p>United States</p>
          </div>
        </div>
      </div>

      {/* ✅ FAQ Section */}
      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <p>find quick answers to common questions if you can't find what you are looking<br/> for,don't hesitate to reach out!to contact us.</p>
      </div>

      {/* ✅ Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-brand">
            <h2>Phaton</h2>
            <p>Subscribe to Updates</p>
            <p>
              Stay informed about our latest digital products and offers.
            </p>
          </div>
          <div className="footer-subscribe">
            <input type="email" placeholder="Your Email Here"  />
            <button>Join</button><br/>
            
          </div>
          
        </div>
        

        <hr />

        <div className="footer-links">
          <div className="footer-col">
            <h4>Quick Links</h4>
            <a href="#">About Us</a>
            <a href="#">Contact Support</a>
            <a href="#">FAQs</a>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>

          <div className="footer-col">
            <h4>Follow Us</h4>
            <a href="#">Facebook Page</a>
            <a href="#">Twitter Feed</a>
            <a href="#">Instagram Gallery</a>
            <a href="#">LinkedIn Profile</a>
            <a href="#">YouTube Channel</a>
          </div>

          <div className="footer-col">
            <h4>Resources</h4>
            <a href="#">Blog Posts</a>
            <a href="#">Case Studies</a>
            <a href="#">Webinars</a>
            <a href="#">Ebooks</a>
            <a href="#">Guides</a>
          </div>

          <div className="footer-col">
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Live Chat</a>
            <a href="#">Feedback</a>
            <a href="#">Community Forum</a>
            <a href="#">Stay Connected</a>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <a href="#">Email Newsletter</a>
            <a href="#">Latest Updates</a>
            <a href="#">Special Offers</a>
            <a href="#">Product News</a>
            <a href="#">Exclusive Content</a>
          </div>

          <div className="footer-col">
            <h4>Legal</h4>
            <a href="#">Terms of Use</a>
            <a href="#">Cookie Policy</a>
            <a href="#">User Agreement</a>
            <a href="#">Data Protection</a>
            <a href="#">Credits</a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 Digital Store. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default ContactForm;
