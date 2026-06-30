import {
  FaChartPie,
  FaNewspaper,
  FaChartLine,
  FaFileAlt,
  FaCog,
} from "react-icons/fa";

import "./Sidebar.css";
import { NavLink } from "react-router-dom";

const Sidebar = ({ open, setOpen }) => {
  const menuItems = [
    { icon: <FaChartPie />, text: "Dashboard", path: "/" },
    { icon: <FaNewspaper />, text: "Feed", path: "/feed" },
    { icon: <FaChartLine />, text: "Analytics", path: "/analytics" },
    { icon: <FaFileAlt />, text: "Reports", path: "/reports" },
    { icon: <FaCog />, text: "Settings", path: "/settings" },
  ];

  return (
    <aside
      className={`sidebar ${open ? "open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="logo">
        <NavLink to="/" className="logo-link" onClick={() => setOpen(false)}>
          <span>SP</span>
          {open && <h2>SocialPulse</h2>}
        </NavLink>
      </div>

      <ul className="menu">
        {menuItems.map((item) => (
          <li key={item.path} className="menu-item">
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `menu-link ${isActive ? "active" : ""}`
              }
              onClick={() => setOpen(false)}
            >
              <span className="icon">{item.icon}</span>
              {open && <span className="text">{item.text}</span>}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;