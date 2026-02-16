import React from "react";
import { NavLink } from "react-router-dom";
import logo from "../images/logo.jpg";

function Navbar() {
  return (
    <>
      <div className="nav d-flex justify-content-between align-items-center p-3 shadow">
        <div className="nav-logo d-flex align-items-center">
          <img
            src={logo}
            alt="logo"
            style={{ width: "50px", marginRight: "10px" }}
          />
          <h4 className="m-0">MYTOURIST</h4>
        </div>

        <div className="nav-links d-flex gap-3">
          <NavLink className="nav-link" to="/">
            Home
          </NavLink>

          <NavLink className="nav-link" to="/about">
            About
          </NavLink>

          <NavLink className="nav-link" to="/packages">
            Packages
          </NavLink>

          <NavLink className="nav-link" to="/contact">
            Contact
          </NavLink>
        </div>
      </div>
    </>
  );
}

export default Navbar;
