import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import "../css/AdminDashboard.css";

function Dashboard() {

  const navigate = useNavigate();

  const [counts, setCounts] = useState({
    gallery: 0,
    messages: 0,
    services: 0,
    about: 0
  });

  const [latestMessages, setLatestMessages] = useState([]);

  useEffect(() => {
    fetchCounts();
    fetchMessages();
  }, []);

  const fetchCounts = async () => {
    try {
      const [g, m, s, a] = await Promise.all([
        axios.get("http://localhost:5000/gallery"),
        axios.get("http://localhost:5000/contact-messages"),
        axios.get("http://localhost:5000/services"),
        axios.get("http://localhost:5000/about-cards"),
      ]);

      setCounts({
        gallery: g.data.length,
        messages: m.data.length,
        services: s.data.length,
        about: a.data.length
      });
    } catch (err) {
      console.log(err);
    }
  };

  const fetchMessages = async () => {
    try {
      const res = await axios.get("http://localhost:5000/contact-messages");
      setLatestMessages(res.data.slice(0, 5));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="admin-dashboard">

      <h2 className="dash-title">Dashboard</h2>

      {/* ===== CARDS ===== */}
      <div className="dash-cards">

     <div className="dash-card" onClick={() => navigate("/admin/gallery")}>
  <h5>Gallery</h5>
  <h2>{counts.gallery}</h2>
  <i className="bi bi-images icon"></i>
</div>

       <div className="dash-card messages-card" onClick={() => navigate("/admin/contact")}>
  <h5>Messages</h5>
  <h2>{counts.messages}</h2>
  <i className="bi bi-chat-dots-fill icon"></i>
</div>

<div className="dash-card services-card" onClick={() => navigate("/admin/services")}>
  <h5>Services</h5>
  <h2>{counts.services}</h2>
  <i className="bi bi-gear-fill icon"></i>
</div>

<div className="dash-card about-card" onClick={() => navigate("/admin/about")}>
  <h5>About Cards</h5>
  <h2>{counts.about}</h2>
  <i className="bi bi-info-circle-fill icon"></i>
</div>

      </div>

      {/* ===== LATEST MESSAGES ===== */}
      <div className="dash-table-card">

        <div className="table-header">
          <h4>Latest Messages</h4>

     <button
  className="view-btn"
  onClick={() => navigate("/admin/contact")}
>
  View More <i className="bi bi-arrow-right ms-1"></i>
</button>
        </div>

        <table className="table table-bordered align-middle text-center">

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Message</th>
            </tr>
          </thead>

          <tbody>
            {latestMessages.map((msg) => (
              <tr key={msg.id}>
                <td>{msg.name}</td>
                <td>{msg.email}</td>
                <td className="msg-cell">{msg.message}</td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Dashboard;