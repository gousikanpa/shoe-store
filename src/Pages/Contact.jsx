import React from "react";
import "../style/Contact.css";

const Contact = () => {
  return (
    <section className="contact py-5">

      <div className="container">

        <div className="text-center mb-5">
          <h5 className="text-warning">CONTACT US</h5>
          <h1>Get In Touch</h1>
          <p>
            We'd love to hear from you. Send us a message anytime.
          </p>
        </div>

        <div className="row g-5">

          {/* Contact Info */}
          <div className="col-lg-5">

            <div className="contact-info">

              <h3>Contact Information</h3>

              <p>📍 Coimbatore, Tamil Nadu</p>

              <p>📞 +91 98765 43210</p>

              <p>📧 support@shoehub.com</p>

              <p>🕒 Mon - Sat : 9 AM - 7 PM</p>

            </div>

          </div>

          {/* Form */}
          <div className="col-lg-7">

            <div className="contact-form">

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Your Email"
              />

              <input
                type="text"
                placeholder="Subject"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
              ></textarea>

              <button>Send Message</button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;