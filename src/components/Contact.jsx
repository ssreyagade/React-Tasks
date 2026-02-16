import React from "react";

function Contact() {
  return (
    <div className="contact-section">
      <div className="contact-container">
        <h2 className="contact-title">Contact Us</h2>

        <form className="contact-form">
          <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter your full name"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Phone</label>
            <input
              type="tel"
              className="form-control"
              placeholder="Enter your phone number"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Message</label>
            <textarea
              className="form-control"
              rows="4"
              placeholder="Write your message here..."
            ></textarea>
          </div>

          <button type="submit" className="btn btn-primary contact-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
