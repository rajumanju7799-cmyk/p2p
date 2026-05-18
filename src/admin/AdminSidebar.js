import { Link, Outlet, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../css/Sidebar.css";

function AdminSidebar() {

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  // ✅ PROTECT ADMIN ROUTE
  useEffect(() => {
    const user = localStorage.getItem("admin");

    if (!user) {
      navigate("/admin-login");
    }
  }, [navigate]);

  // ✅ LOGOUT FUNCTION
  const handleLogout = () => {
    localStorage.removeItem("admin");
    navigate("/admin-login");
  };

  return (
    <div className="layout admin-layout">

      {/* HAMBURGER */}
      <button
        className="hamburger"
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? "✕" : "☰"}
      </button>

      {/* OVERLAY */}
      {mobileOpen && (
        <div
          className="overlay active"
          onClick={() => setMobileOpen(false)}
        ></div>
      )}

      {/* SIDEBAR */}
      <nav className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileOpen ? "active" : ""}`}>

        {/* LOGO */}
        <div
          className="logo-container"
          onClick={() => setCollapsed(!collapsed)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            flexDirection: "column"
          }}
        >
          <img
            src="http://localhost:5000/images/logo.png"
            alt="logo"
            className="logo-img"
            style={{ width: "40px" }}
          />

          {!collapsed && (
            <h4 style={{ color: "#fff", margin: 0 }}>Admin</h4>
          )}
        </div>

        {/* MENU */}
        <div className="menu-container">

          <Link to="/admin" className="sidebar-link">
            <i className="fas fa-chart-line"></i>
            <span className="hide-on-collapse">Dashboard</span>
          </Link>

          <Link to="/admin/home" className="sidebar-link">
            <i className="fas fa-home"></i>
            <span className="hide-on-collapse">Manage Home</span>
          </Link>

          <Link to="/admin/about" className="sidebar-link">
            <i className="fas fa-user"></i>
            <span className="hide-on-collapse">Manage About</span>
          </Link>

          <Link to="/admin/services" className="sidebar-link">
            <i className="fas fa-cogs"></i>
            <span className="hide-on-collapse">Manage Services</span>
          </Link>

          <Link to="/admin/gallery" className="sidebar-link">
            <i className="fas fa-image"></i>
            <span className="hide-on-collapse">Manage Gallery</span>
          </Link>
<Link to="/admin/contact-info" className="sidebar-link">
  <i className="fas fa-address-book"></i>
  <span className="hide-on-collapse">Contact Info</span>
</Link>
          <Link to="/admin/contact" className="sidebar-link">
            <i className="fas fa-envelope"></i>
            <span className="hide-on-collapse">Manage Contact</span>
          </Link>

        </div>

        {/* LOGOUT BUTTON */}
<div className="sidebar-logout">
  <button onClick={handleLogout} className="sidebar-link logout-btn">
    <i className="fas fa-right-from-bracket"></i>
    <span className="hide-on-collapse">Logout</span>
  </button>
</div>

      </nav>

      {/* CONTENT */}
      <main className={`main-content ${collapsed ? "collapsed" : ""}`}>
        <Outlet />
      </main>

    </div>
  );
}

export default AdminSidebar;