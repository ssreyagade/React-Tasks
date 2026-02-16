import React from "react";

/* ================= NORTH IMAGES ================= */
import shimla from "../images/shimla.webp";
import kashmir from "../images/Kashmir.jpg";
import ladakh from "../images/ladakh.jpg";

/* ================= EAST IMAGES ================= */
import chilika from "../images/east/Chilika-Lake-Odisha-768x379.jpg";
import kaziranga from "../images/east/Kaziranga.jpg";
import lingaraj from "../images/east/Lingaraj-Temple-Odisha-768x512.jpg";

/* ================= WEST IMAGES ================= */
import west1 from "../images/west/WhatsApp Image 2025-12-29 at 7.12.16 PM (1).jpeg";
import west2 from "../images/west/WhatsApp Image 2025-12-29 at 7.12.15 PM (1).jpeg";
import west3 from "../images/west/WhatsApp Image 2025-12-29 at 7.12.17 PM (1).jpeg";

/* ================= SOUTH IMAGES ================= */
import south1 from "../images/south/WhatsApp Image 2025-12-29 at 7.12.19 PM (1).jpeg";
import south2 from "../images/south/WhatsApp Image 2025-12-29 at 7.12.20 PM (1).jpeg";
import south3 from "../images/south/WhatsApp Image 2025-12-29 at 7.12.20 PM.jpeg";

function Packages() {
  return (
    <div className="container my-5">
      <h2 className="text-center mb-5 fw-bold">Our Tour Packages</h2>

      <div className="row g-4">
        {/* ================= NORTH PACKAGE ================= */}
        <div className="col-md-6">
          <div className="card shadow">
            <h4 className="text-center mt-3">North India Package</h4>

            <div
              id="northCarousel"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src={shimla} className="d-block w-100" alt="Shimla" />
                  <div className="carousel-caption">
                    <h5>Explore North India</h5>
                    <p>
                      Experience majestic mountains, royal palaces, and
                      spiritual destinations. Visit Kashmir, Himachal,
                      Rajasthan, Delhi, and the iconic Taj Mahal.
                    </p>
                  </div>
                </div>
                <div className="carousel-item">
                  <img src={kashmir} className="d-block w-100" alt="Kashmir" />
                </div>
                <div className="carousel-item">
                  <img src={ladakh} className="d-block w-100" alt="Ladakh" />
                </div>
              </div>

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#northCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#northCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>

            <div className="card-body">
              <p>1N Srinagar • 1N Sonmarg • 2N Pahalgam • 1N Gulmarg</p>
              <p>
                <strong>₹38,177 / Person</strong>
              </p>
              <button className="btn btn-primary w-100">Book Now</button>
            </div>
          </div>
        </div>

        {/* ================= EAST PACKAGE ================= */}
        <div className="col-md-6">
          <div className="card shadow">
            <h4 className="text-center mt-3">East India Package</h4>

            <div
              id="eastCarousel"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src={chilika}
                    className="d-block w-100"
                    alt="Chilika Lake"
                  />
                  <div className="carousel-caption">
                    <h5>Discover East India</h5>
                    <p>
                      Enjoy scenic hills, ancient temples, rich culture, and
                      serene beaches. Explore West Bengal, Odisha, Sikkim,
                      Darjeeling, and the beauty of the East.
                    </p>
                  </div>
                </div>
                <div className="carousel-item">
                  <img
                    src={kaziranga}
                    className="d-block w-100"
                    alt="Kaziranga"
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={lingaraj}
                    className="d-block w-100"
                    alt="Lingaraj Temple"
                  />
                </div>
              </div>

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#eastCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#eastCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>

            <div className="card-body">
              <p>2N Darjeeling • 1N Gangtok • 1N Puri • 1N Kolkata</p>
              <p>
                <strong>₹34,999 / Person</strong>
              </p>
              <button className="btn btn-success w-100">Book Now</button>
            </div>
          </div>
        </div>

        {/* ================= WEST PACKAGE ================= */}
        <div className="col-md-6">
          <div className="card shadow">
            <h4 className="text-center mt-3">West India Package</h4>

            <div
              id="westCarousel"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src={west1}
                    className="d-block w-100"
                    alt="West India 1"
                  />
                  <div className="carousel-caption">
                    <h5>Experience West India</h5>
                    <p>
                      Witness vibrant cities, desert landscapes, coastal beauty,
                      and historic forts. Travel through Gujarat, Maharashtra,
                      Goa, and the stunning Konkan coast.
                    </p>
                  </div>
                </div>
                <div className="carousel-item">
                  <img
                    src={west2}
                    className="d-block w-100"
                    alt="West India 2"
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={west3}
                    className="d-block w-100"
                    alt="West India 3"
                  />
                </div>
              </div>

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#westCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#westCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>

            <div className="card-body">
              <p>2N Goa • 1N Mumbai • 1N Gujarat</p>
              <p>
                <strong>₹32,499 / Person</strong>
              </p>
              <button className="btn btn-info w-100">Book Now</button>
            </div>
          </div>
        </div>

        {/* ================= SOUTH PACKAGE ================= */}
        <div className="col-md-6">
          <div className="card shadow">
            <h4 className="text-center mt-3">South India Package</h4>

            <div
              id="southCarousel"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img
                    src={south1}
                    className="d-block w-100"
                    alt="South India 1"
                  />
                  <div className="carousel-caption">
                    <h5>Explore South India</h5>
                    <p>
                      Relax among lush greenery, hill stations, temples, and
                      backwaters. Visit Kerala, Tamil Nadu, Karnataka, Andhra
                      Pradesh, and Telangana.
                    </p>
                  </div>
                </div>
                <div className="carousel-item">
                  <img
                    src={south2}
                    className="d-block w-100"
                    alt="South India 2"
                  />
                </div>
                <div className="carousel-item">
                  <img
                    src={south3}
                    className="d-block w-100"
                    alt="South India 3"
                  />
                </div>
              </div>

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#southCarousel"
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon"></span>
              </button>
              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#southCarousel"
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon"></span>
              </button>
            </div>

            <div className="card-body">
              <p>2N Munnar • 1N Thekkady • 1N Alleppey • 1N Kochi</p>
              <p>
                <strong>₹36,999 / Person</strong>
              </p>
              <button className="btn btn-danger w-100">Book Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Packages;
