import "../css/Style.css";
import { useEffect, useState } from "react";
import axios from "axios";

function Home() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:5000/home")
      .then((res) => {
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <section id="home" className="section home-section">

      {/* DYNAMIC IMAGE */}
      <img
        src={`http://localhost:5000/images/${data.image}`}
        alt="bg"
        className="home-bg"
      />

    </section>
  );
}

export default Home;