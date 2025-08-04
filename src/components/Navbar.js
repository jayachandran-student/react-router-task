
import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink to="/all" activeclassname="active">All</NavLink>
      <NavLink to="/fullstack">Full Stack Development</NavLink>
      <NavLink to="/datascience">Data Science</NavLink>
      <NavLink to="/cybersecurity">Cyber Security</NavLink>
      <NavLink to="/career">Career</NavLink>
    </nav>
  );
};

export default Navbar;
