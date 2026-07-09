import React from "react";
import "../style/Newsletter.css";

const Newsletter = () => {
  return (
    <section className="newsletter my-5">
      <div className="container">

        <div className="newsletter-box text-center">

          <h5 className="text-warning">For Updates!!</h5>

          <h1 className="fw-bold text-white">
            Stay Updated
          </h1>

          <p>
            Subscribe to get the latest shoes, exclusive offers,
            and new arrivals directly in your inbox.
          </p>

          <div className="subscribe-box mt-4">

            <input
              type="email"
              placeholder="Enter your email"
            />

            <button>Subscribe</button>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Newsletter;