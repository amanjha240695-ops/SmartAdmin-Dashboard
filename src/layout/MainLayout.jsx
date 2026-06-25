import Sidebar from "../components/sidebar/Sidebar";
import Navbar from "../components/Navbar/Navbar";
import "./MainLayout.css";
import { useState } from "react";

const MainLayout = ({ children }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="layout">
      <Sidebar open={open} setOpen={setOpen} />

      <div className={`content ${open ? "shift" : ""}`}>
        <Navbar />

        <main className="main">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;