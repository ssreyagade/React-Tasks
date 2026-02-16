import React from "react";

// Import Images
import north from "../images/2023-01-12-12-48-28-9MustVisitPlacesInNorthIndia.jpg";
import east from "../images/east-india-1667103374-lb.jpg";
import west from "../images/places-to-visit-in-konkan.jpg";
import south from "../images/R.jpg";

function Home() {
  return (
    <>
      <div className="search-box text-center p-3 bg-light">
        <input
          type="text"
          className="form-control d-inline w-50 me-2"
          placeholder="Search destinations, packages..."
        />
        <button className="btn btn-primary">Search</button>
      </div>

      <div className="container-fluid p-0">
        <div
          id="carouselExampleCaptions"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          {/* Indicators */}
          <div className="carousel-indicators">
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="0"
              className="active"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="1"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="2"
            ></button>
            <button
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide-to="3"
            ></button>
          </div>

          {/* Slides */}
          <div className="carousel-inner">
            {/* North India */}
            <div className="carousel-item active">
              <img src={north} className="d-block w-100" alt="North India" />
              <div className="carousel-caption d-none d-md-block">
                <h5>Explore North India</h5>
                <p>
                  Experience majestic mountains, royal palaces, and spiritual
                  destinations like Kashmir, Himachal, Rajasthan, Delhi and Taj
                  Mahal.
                </p>
              </div>
            </div>

            {/* East India */}
            <div className="carousel-item">
              <img src={east} className="d-block w-100" alt="East India" />
              <div className="carousel-caption d-none d-md-block">
                <h5>Discover East India</h5>
                <p>
                  Explore scenic hills, temples, culture and beaches in West
                  Bengal, Odisha, Sikkim and Darjeeling.
                </p>
              </div>
            </div>

            {/* West India */}
            <div className="carousel-item">
              <img src={west} className="d-block w-100" alt="West India" />
              <div className="carousel-caption d-none d-md-block">
                <h5>Experience West India</h5>
                <p>
                  Travel through Gujarat, Maharashtra, Goa and the stunning
                  Konkan coastline.
                </p>
              </div>
            </div>

            {/* South India */}
            <div className="carousel-item">
              <img src={south} className="d-block w-100" alt="South India" />
              <div className="carousel-caption d-none d-md-block">
                <h5>Explore South India</h5>
                <p>
                  Enjoy Kerala backwaters, Tamil Nadu temples, Karnataka hills,
                  and Andhra & Telangana heritage.
                </p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="prev"
          >
            <span className="carousel-control-prev-icon"></span>
          </button>

          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide="next"
          >
            <span className="carousel-control-next-icon"></span>
          </button>
        </div>

        <div className="text-center my-4">
          <button className="btn btn-primary btn-lg">Explore Now</button>
        </div>
      </div>
    </>
  );
}

export default Home;
