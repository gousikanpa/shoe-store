import React from "react";
import "../style/Footer.css";

const Footer = () => {
  return (
    <footer className="footer mt-5">

      <div className="container">

        <div className="row gy-4">

          {/* Logo */}

          <div className="col-lg-4 col-md-6">

            <h2 className="logo">
              Shoe<span>Hub</span>
            </h2>

            <p>
              Discover premium sneakers and fashion
              footwear for every occasion.
            </p>

          </div>

          {/* Quick Links */}

          <div className="col-lg-2 col-md-6">

            <h5>Quick Links</h5>

            <ul>

              <li>Home</li>

              <li>Products</li>

              <li>Trending</li>

              <li>Contact</li>

            </ul>

          </div>

          {/* Categories */}

          <div className="col-lg-3 col-md-6">

            <h5>Categories</h5>

            <ul>

              <li>Running</li>

              <li>Sports</li>

              <li>Casual</li>

              <li>Training</li>

            </ul>

          </div>

          {/* Contact */}

          <div className="col-lg-3 col-md-6">

            <h5>Contact</h5>

            <p>📍 Coimbatore, Tamil Nadu</p>

            <p>📧 info@shoehub.com</p>

            <p>📞 +91 98765 43210</p>

          </div>

        </div>

        <hr />

        <div className="bottom-footer">

          <p>
            © 2026 ShoeHub. All Rights Reserved.
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;