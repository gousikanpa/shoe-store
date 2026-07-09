import React from "react";
import "../style/About.css";

const About = () => {
  return (
    <section className="about">

      {/* Hero */}
      <div className="about-hero">
        <div className="container text-center">
          <h4>ABOUT US</h4>
          <h1>Step Into Style</h1>
          <p>
            Discover premium footwear crafted for comfort,
            performance, and everyday fashion.
          </p>
        </div>
      </div>

      {/* Story */}
      <div className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
              className="img-fluid rounded"
              alt="shoe"
            />
          </div>

          <div className="col-lg-6">

            <h5 className="text-warning">OUR STORY</h5>

            <h2>We Create Premium Shoes</h2>

            <p>
              Our goal is to deliver stylish, comfortable,
              and high-quality footwear for every occasion.
            </p>

            <button className="btn btn-warning">
              Explore More
            </button>

          </div>

        </div>

      </div>

      {/* Why Choose Us */}

      <div className="container py-5">

        <h2 className="text-center mb-5">
          Why Choose Us
        </h2>

        <div className="row g-4">

          <div className="col-md-3">
            <div className="choose-card">
              🚚
              <h4>Free Shipping</h4>
              <p>Fast delivery worldwide.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="choose-card">
              💳
              <h4>Secure Payment</h4>
              <p>100% Safe Checkout.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="choose-card">
              ⭐
              <h4>Premium Quality</h4>
              <p>Best materials used.</p>
            </div>
          </div>

          <div className="col-md-3">
            <div className="choose-card">
              🔄
              <h4>Easy Return</h4>
              <p>7 Days Return Policy.</p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default About;