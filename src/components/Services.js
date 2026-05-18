import "../css/Style.css";
import { useEffect, useState } from "react";
import axios from "axios";

function Services() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/services")
      .then(res => setServices(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <section id="services" className="section services-section">

      <div className="content-box">
        <h1 className="title">Goshala Activities</h1>

        <div className="services-grid">

          {services.map((item) => (
            <div className="service-card" key={item.id}>

              <img
                src={`http://localhost:5000/images/${item.image}`}
                alt={item.title}
              />

              <span className={`badge ${item.badge_color}`}>
                {item.status}
              </span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

              <p className="read-more">Read More →</p>

            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Services;