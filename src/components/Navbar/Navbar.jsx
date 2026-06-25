import {FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
      <div className="search">
        <FaSearch/>
        <input type="text" placeholder="Search..." />
      </div>
      <div className="icons">
        <FaBell/> 
        <FaUserCircle/>
      </div>      
    </div>
  );
};

export default Navbar;
