import { useEffect, useState } from "react";
import axios from "axios";

function ManageHome() {

  const [home, setHome] = useState(null);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios.get("http://localhost:5000/home")
      .then(res => setHome(res.data))
      .catch(err => console.log(err));
  };

  // FILE CHANGE
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);

    if (selected) {
      setPreview(URL.createObjectURL(selected));
    }
  };

  // SAVE (ADD OR UPDATE)
  const handleSave = () => {
    if (!file) return alert("Select image");

    const formData = new FormData();
    formData.append("image", file);

    axios.post("http://localhost:5000/home", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
      .then(() => {
        alert("Saved Successfully ✅");
        setFile(null);
        setPreview(null);
        fetchData();
      })
      .catch(err => console.log(err));
  };

  if (!home) return <p>Loading...</p>;

  return (
  <div className="admin-container">

    <h2 className="admin-title">Manage Home (Single Image)</h2>

    {/* ROW */}
    <div className="row-box">

      {/* LEFT */}
      <div className="card half">
        <h4>Current Image</h4>

        {home.image && (
          <img
            src={`http://localhost:5000/images/${home.image}`}
            alt=""
            className="preview-img"
          />
        )}
      </div>

      {/* RIGHT */}
 <div className="card half">

  <div style={{ width: "100%" }}> {/* ✅ FORCE FULL WIDTH */}

    <h4 className="text-center">Replace Image</h4>

    <label
      className="upload-box"
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        const droppedFile = e.dataTransfer.files[0];

        if (droppedFile) {
          setFile(droppedFile);
          setPreview(URL.createObjectURL(droppedFile));
        }
      }}
    >
      <input type="file" onChange={handleFileChange} hidden />

      {!preview ? (
        <div className="upload-placeholder">
          <p>Drag & Drop Image</p>
          <span>or Click to Upload</span>
        </div>
      ) : (
        <img src={preview} alt="preview" className="preview-img" />
      )}
    </label>

    {/* BUTTON WRAPPER */}
    <div style={{ display: "flex", justifyContent: "flex-end" }}>
      <button
        className="btn green mt-2"
        style={{ width: "30%" }}
        onClick={handleSave}
      >
        Save Image
      </button>
    </div>

  </div>

</div>

    </div>

  </div>
);
}

export default ManageHome;