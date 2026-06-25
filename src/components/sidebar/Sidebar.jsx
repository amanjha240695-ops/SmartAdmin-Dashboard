import {
  FaChartPie,
  FaNewspaper,
  FaChartLine,
  FaFileAlt,
  FaCog,
} from "react-icons/fa";

import "./Sidebar.css";

const Sidebar = ({ open, setOpen }) => {
  const menuItems = [
    { icon: <FaChartPie />, text: "Dashboard" },
    { icon: <FaNewspaper />, text: "Feed" },
    { icon: <FaChartLine />, text: "Analytics" },
    { icon: <FaFileAlt />, text: "Reports" },
    { icon: <FaCog />, text: "Settings" },
  ];

  return (
    <aside
      className={`sidebar ${open ? "open" : ""}`}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* Logo */}
      <div className="logo">
        <span>SP</span>
        {open && <h2>SocialPulse</h2>}
      </div>

      {/* Menu */}
      <ul className="menu">
        {menuItems.map((item, index) => (
          <li key={index} className="menu-item">
            <span className="icon">{item.icon}</span>
            {open && <span className="text">{item.text}</span>}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;