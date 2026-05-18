import "../css/Style.css";
import { useEffect, useState } from "react";
import axios from "axios";

function About() {
  const [about, setAbout] = useState(null);
  const [cards, setCards] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/about")
      .then(res => setAbout(res.data))
      .catch(err => console.log(err));

    axios.get("http://localhost:5000/about-cards")
      .then(res => setCards(res.data))
      .catch(err => console.log(err));
  }, []);

  if (!about) return <p>Loading...</p>;

  return (
    <section id="about" className="section about-section">
      
      <div className="content-box">
        <h1 className="title">{about.title}</h1>

      <div className="about_dec">
          <div  dangerouslySetInnerHTML={{ __html: about.description }}/>
      </div>

        <h3 className="sub-title">Our Core Activities</h3>

        <div className="card-grid">
          
          {cards.map((item) => (
            <div className="info-card" key={item.id}>
              <i className={item.icon}></i>
              <h5>{item.title}</h5>
              <p>{item.description}</p>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default About;