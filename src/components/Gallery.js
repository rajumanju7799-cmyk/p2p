import { useEffect, useState } from "react";
import axios from "axios";

import { Fancybox } from "@fancyapps/ui";
import "@fancyapps/ui/dist/fancybox/fancybox.css";

import "../css/Style.css";

function Gallery() {
  const [images, setImages] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/gallery")
      .then(res => setImages(res.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    Fancybox.bind("[data-fancybox='gallery']", {
      Toolbar: {
        display: ["zoom", "slideShow", "fullScreen", "thumbs", "close"]
      }
    });

    return () => {
      Fancybox.destroy();
    };
  }, [images]); // rebind after images load

  return (
    <section id="gallery" className="section gallery-section">

      <div className="content-box">
        <h1 className="title">Gallery</h1>

        <div className="gallery-container">

          {images.map((item) => (
            <div className="gallery-card" key={item.id}>
              <a
                href={`http://localhost:5000/images/${item.image}`}
                data-fancybox="gallery"
              >
                <img
                  src={`http://localhost:5000/images/${item.image}`}
                  alt=""
                />
              </a>
            </div>
          ))}

        </div>
      </div>

    </section>
  );
}

export default Gallery;