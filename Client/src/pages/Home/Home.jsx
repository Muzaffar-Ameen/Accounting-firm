import React, { useState } from "react";

import "./Home.css";

const HomePage = () => {
  return (
    <div className="homepage">
      {/* Hero Section */}
      <div className="hero-section">
        <div className="hero-content">
          <h1>Professional Accounting Firm</h1>
          <p>
            We are a highly-rated CPA firm serving businesses and individuals
            with expert tax, bookkeeping & advisory services.
          </p>
          <button className="btn-primary">Request a Consultation</button>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80"
            alt="Accounting Firm"
          />
        </div>
      </div>


           {/* Software Expertise Section */}
<div className="software-section">
  <h2 className="software-title">Software Expertise</h2>
  <p className="software-subtitle">Accounting Softwares</p>

  <div className="software-logos">

  <div className="software-item">
    <img src="/logos/zoho.png" alt="Zoho" />
  </div>

  <div className="software-item">
    <img src="/logos/microsoft-365.png" alt="Microsoft 365" />
    {/* <span>Microsoft 365</span> */}
  </div>

  <div className="software-item">
    <img src="/logos/quickbooks.png" alt="QuickBooks" />
    {/* <span>QuickBooks</span> */}
  </div>

  <div className="software-item">
    <img src="/logos/wave.png" alt="Wave" />
    {/* <span>Wave</span> */}
  </div>

  <div className="software-item">
    <img src="/logos/xero.png" alt="Xero" />
  </div>

</div>
</div>

{/* Services Section */}
<div className="services-section" id="services">
  <h2 className="services-title">
    Our <span>Services</span>
  </h2>
  <p className="services-subtitle">
    Expert accounting solutions tailored to your business
  </p>

  <div className="services-grid">

    {/* Accounting & Bookkeeping */}
    <div className="service-bg-card">
      <img
        src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1400&q=80"
        alt="Accounting & Bookkeeping"
      />
      <div className="service-overlay">
        <div className="service-icon">💰</div>
        <h3>Accounting & Bookkeeping</h3>
        <p>
          From daily transactions to year-end reporting, our bookkeeping
          services keep your finances accurate and tax-ready.
        </p>
      </div>
    </div>

    {/* Audit Preparation */}
    <div className="service-bg-card">
      <img
        src="https://images.unsplash.com/photo-1604594849809-dfedbc827105?auto=format&fit=crop&w=1400&q=80"
        alt="Audit Preparation"
      />
      <div className="service-overlay">
        <div className="service-icon">📑</div>
        <h3>Audit Preparation</h3>
        <p>
          We handle reconciliations, documentation, and compliance so your
          business is always audit-ready.
        </p>
      </div>
    </div>

    {/* Financial Modeling */}
    <div className="service-bg-card">
      <img
        src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80"
        alt="Financial Modeling"
      />
      <div className="service-overlay">
        <div className="service-icon">📊</div>
        <h3>Financial Modeling</h3>
        <p>
          Make informed decisions with financial models that forecast growth
          and support long-term planning.
        </p>
      </div>
    </div>

  </div>
</div>


{/* ===============================
   Business Industry Section
================================ */}
<div className="industry-section">
  <h2 className="industry-title">Business Industry</h2>
  <p className="industry-subtitle">Related tools</p>

  <div className="industry-logos">
    <div className="industry-item">
      <img src="/logos/klarna.png" alt="Klarna" />
    </div>

    <div className="industry-item">
      <img src="/logos/shopify.png" alt="Shopify" />
    </div>

    <div className="industry-item">
      <img src="/logos/amazon.png" alt="Amazon" />
    </div>

    <div className="industry-item">
      <img src="/logos/woocommerce.png" alt="WooCommerce" />
    </div>

    <div className="industry-item">
      <img src="/logos/etsy.png" alt="Etsy" />
    </div>
  </div>
</div>

{/* ===============================
   Who We Are Section
================================ */}
<div className="who-we-are-section">
  <div className="who-content">
    <span className="who-badge">Who We Are</span>
    <h2>We Provide the Perfect Solution for All Bookkeeping Services</h2>

    <p>
      We help businesses simplify their financial operations with accurate,
      reliable, and transparent bookkeeping services. Our team focuses on
      compliance, clarity, and long-term growth so you can make confident
      business decisions.
    </p>

    <p>
      From daily transaction tracking to financial reporting and reconciliations,
      our accounting professionals ensure every number tells a clear and
      trustworthy story.
    </p>
  </div>

  <div className="who-image">
    <img
      src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=1200&q=90"
      alt="Accounting Team"
    />
  </div>
</div>

{/* ===============================
   Industries We Serve
================================ */}
<div className="industries-serve-section">
  <div className="industries-grid">
    <div className="industry-box">
      <img src="/logos/real-estate.png" alt="Real Estate" />
      <span>Real Estate</span>
    </div>

    <div className="industry-box">
      <img src="/logos/construction.png" alt="Construction" />
      <span>Construction</span>
    </div>

    <div className="industry-box">
      <img src="/logos/ecommerce.png" alt="E-Commerce" />
      <span>E-Commerce</span>
    </div>

    <div className="industry-box">
      <img src="/logos/healthcare.png" alt="Health And Daycare" />
      <span>Health And Daycare</span>
    </div>

    <div className="industry-box">
      <img src="/logos/tech.png" alt="Tech" />
      <span>Tech</span>
    </div>

    <div className="industry-box">
      <img src="/logos/small-business.png" alt="Small Businesses" />
      <span>Small Businesses</span>
    </div>
  </div>
</div>



      {/* Why Choose Us Section */}
      <div className="why-choose-section">
        <h2>Why Clients Choose Us</h2>
        <p>
          The majority of our clients stay with us long term thanks to our
          availability, transparent pricing, and high-quality service.
        </p>
        <button className="btn-primary">Find Out More</button>
      </div>

      {/* Client Success Storiess Section */}
      <div className="testimonials-section">
        <h2>Client Success Stories</h2>
        <div className="testimonial-cards">
          {/* Testimonial 1 */}
          <div className="testimonial-card">
            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=100&q=80"
              alt="Client Amin"
            />


            <p>
              “They helped me grow my business while managing my taxes
              expertly.”
            </p>
            <h4>Amin, Small Business</h4>
          </div>

          {/* Testimonial 2 */}
          <div className="testimonial-card">
            <img
              src="https://images.unsplash.com/photo-1607746882042-944635dfe10e?auto=format&fit=crop&w=100&q=80"
              alt="Client Bhagat"
            />
            <p>“Their international tax team is top-notch.”</p>
            <h4>Bhagat, International Taxes</h4>
          </div>

          {/* Testimonial 3 */}
          <div className="testimonial-card">
            <img
              src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=100&q=80"
              alt="Client Jamy"
            />
            <p>
              “Such a relief to have expert advice for my e-commerce business.”
            </p>
            <h4>Jamy, E-Commerce</h4>
          </div>
        </div>
      </div>

      
    </div>
  );
};

export default HomePage;
