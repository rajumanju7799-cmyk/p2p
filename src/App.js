import { Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import AdminSidebar from "./admin/AdminSidebar";
import AdminLogin from "./admin/AdminLogin";
import Dashboard from "./admin/Dashboard";
import ManageServices from "./admin/ManageServices";
import ManageGallery from "./admin/ManageGallery";
import ManageContact from "./admin/ManageContact";
import ManageHome from "./admin/ManageHome";
import ManageAbout from "./admin/ManageAbout";
import ManageContactInfo from "./admin/ManageContactInfo"; 

import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";

import bgVideo from "./assets/img/bg-video.mp4";

function App() {
  return (
    <div className="app">

      <Routes>

        {/* ✅ ADMIN PANEL */}
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin/*" element={<AdminSidebar />}>
          <Route index element={<Dashboard />} />
          <Route path="home" element={<ManageHome />} />
          <Route path="about" element={<ManageAbout />} />
          <Route path="services" element={<ManageServices />} />
          <Route path="gallery" element={<ManageGallery />} />
          <Route path="contact-info" element={<ManageContactInfo />} />
          <Route path="contact" element={<ManageContact />} />
        </Route>

        {/* ✅ USER WEBSITE */}
        <Route
          path="/*"
          element={
            <>
              <video autoPlay muted loop className="bg-video">
                <source src={bgVideo} type="video/mp4" />
              </video>
              <div className="overlay"></div>
              <Sidebar />
            </>
          }
        />

      </Routes>

    </div>
  );
}

export default App;