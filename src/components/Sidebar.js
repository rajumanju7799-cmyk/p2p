import React, { useState, useEffect } from "react";
import "../css/Sidebar.css";
import axios from "axios";

import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Gallery from "./Gallery";
import Contact from "./Contact";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  const [menu, setMenu] = useState([]);
  const [logo, setLogo] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/sidebar")
      .then((res) => {
        const data = res.data;

        const menuItems = data.filter(item => item.is_logo === 0);
        const logoItem = data.find(item => item.is_logo === 1);

        setMenu(menuItems);
        if (logoItem) setLogo(logoItem.name);
      })
      .catch(err => console.log(err));
  }, []);

  const changeSection = (id) => {
    setActive(id);
    setMobileOpen(false);
  };

  return (
    <div className="layout">

      {/* HAMBURGER */}
      <button className="hamburger" onClick={() => setMobileOpen(!mobileOpen)}>
        {mobileOpen ? "✕" : "☰"}
      </button>

      {/* OVERLAY */}
      {mobileOpen && (
        <div className="overlay active" onClick={() => setMobileOpen(false)}></div>
      )}

      {/* SIDEBAR */}
      <nav className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "active" : ""}`}>

        {/* LOGO */}
        <div className="logo-container" onClick={() => setCollapsed(!collapsed)}>
          {logo && (
            <img
              src={`http://localhost:5000/images/${logo}`}
              alt="logo"
              className="logo-img"
            />
          )}
        </div>

        {/* MENU */}
        <div className="menu-container">

          {menu.map((item) => (
            <div
              key={item.id}
              onClick={() => changeSection(item.section)}
              className={`sidebar-link ${active === item.section ? "active" : ""}`}
            >
              <i className={item.icon}></i>
              <span className="hide-on-collapse">{item.name}</span>
            </div>
          ))}

        </div>
      </nav>

      {/* MAIN CONTENT */}
      <main className={`main-content ${collapsed ? "collapsed" : ""}`}>
        {active === "home" && <Home />}
        {active === "about" && <About />}
        {active === "services" && <Services />}
        {active === "gallery" && <Gallery />}
        {active === "contact" && <Contact />}
      </main>

    </div>
  );
}

export default Sidebar;