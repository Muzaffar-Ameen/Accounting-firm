import React from "react";

const Footer = () => {
  return (
    <footer className="footer my-10 py-4 bg-dark text-white">
      <div className="footer-container" id="footer">

        {/* Contact + Links */}
        <div className="footer-section">
          <div className="footer-content">

            {/* Contact Us */}
            <div className="footer-contact">
              <h3>Contact Us</h3>
              <p>Lahore, Pakistan</p>
              <p>Email: muzaffarameen389@gmail.com</p>
              <p>Phone: +92 347 4862915</p>
            </div>

            {/* Extra Links */}
            <div className="footer-links">
              <a href="#services">Services</a>
              <a href="#footer">About Us</a>
              <a href="/">Home</a>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="social-links">
          <a
            href="https://www.facebook.com/muzaffar.sahi"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-facebook"></i>
          </a>

          <a
            href="https://www.linkedin.com/in/muzaffar-ameen-0b5484284"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-linkedin"></i>
          </a>

          <a
            href="https://github.com/Muzaffar-Ameen"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-github"></i>
          </a>

          <a
            href="https://wa.me/923474862915"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fab fa-whatsapp"></i>
          </a>
        </div>

        {/* Copyright */}
        <p className="footer-copy">
          © {new Date().getFullYear()} Accounting professional. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
