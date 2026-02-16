import React from "react";
import aboutImg from "../images/south/WhatsApp Image 2025-12-29 at 7.12.19 PM.jpeg"; // 👈 Make sure image exists in src/images/

function About() {
  return (
    <div className="container mt-5">
      <div className="row align-items-center">
        {/* LEFT SIDE IMAGE */}
        <div className="col-md-6">
          <img
            src={aboutImg}
            alt="About Incredible India Tours"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* RIGHT SIDE CONTENT */}
        <div className="col-md-6">
          <h2 className="mb-4">About Us</h2>

          <p>
            <strong>Incredible India Tours</strong> is a trusted tourism company
            offering customized travel packages across India. We specialize in
            creating unforgettable journeys tailored to your preferences and
            budget.
          </p>

          <p>
            We provide complete travel solutions including flights, hotels,
            sightseeing, transportation, and guided tours. Our experienced team
            ensures every detail of your trip is perfectly planned.
          </p>

          <p>
            From the snowy mountains of North India to the serene backwaters of
            South India, from vibrant Western cities to culturally rich Eastern
            destinations — we bring you the best of India.
          </p>

          <p>
            Our mission is to deliver unforgettable travel experiences at
            affordable prices while ensuring comfort, safety, and customer
            satisfaction.
          </p>

          <button className="btn btn-primary mt-3">Explore Our Packages</button>
        </div>
      </div>
    </div>
  );
}

export default About;
