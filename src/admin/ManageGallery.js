import { useEffect, useState } from "react";
import axios from "axios";

function ManageGallery() {

  const [gallery, setGallery] = useState([]);

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const [replaceFile, setReplaceFile] = useState(null);
  const [replacePreview, setReplacePreview] = useState(null);
  const [replaceId, setReplaceId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios.get("http://localhost:5000/gallery")
      .then(res => setGallery(res.data));
  };

  // ================= ADD =================
  const handleFile = (e) => {
    const f = e.target.files[0];
    setFile(f);
    if (f) setPreview(URL.createObjectURL(f));
  };

  const handleAdd = () => {
    if (!file) return alert("Select image");

    const formData = new FormData();
    formData.append("image", file);

    axios.post("http://localhost:5000/gallery", formData)
      .then(() => {
        alert("Added ✅");
        fetchData();
        setFile(null);
        setPreview(null);
      });
  };

  // ================= REPLACE =================
  const openReplaceModal = (item) => {
    setReplaceId(item.id);
    setReplacePreview(`http://localhost:5000/images/${item.image}`);
    setReplaceFile(null);
  };

  const handleReplaceFile = (e) => {
    const f = e.target.files[0];
    setReplaceFile(f);

    if (f) {
      setReplacePreview(URL.createObjectURL(f));
    }
  };

  const handleReplaceUpload = () => {
    if (!replaceFile) return alert("Select file first");

    const formData = new FormData();
    formData.append("image", replaceFile);

    axios.put(`http://localhost:5000/gallery/${replaceId}`, formData)
      .then(() => {
        alert("Image Replaced ✅");
        fetchData();
        setReplaceFile(null);
        setReplacePreview(null);
        setReplaceId(null);
      });
  };

  // ================= DELETE =================
  const handleDelete = (id) => {
    if (!window.confirm("Delete image?")) return;

    axios.delete(`http://localhost:5000/gallery/${id}`)
      .then(() => fetchData());
  };

  return (
    <div className="container-fluid py-4">

      <div className="d-flex justify-content-between align-items-center mb-3">
  <h2 className="fw-bold mb-0">Manage Gallery</h2>

  <button
    className="btn btn-success adding-btn"
    data-bs-toggle="modal"
    data-bs-target="#galleryModal"
  >
    + Add Image
  </button>
</div>

      {/* TABLE */}
      <div className="card shadow-sm custom-car-height">
        <div className="card-body table-responsive">

          <table className="table table-bordered align-middle text-center">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Preview</th>
                <th>Replace</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody className="gallery_changes">
              {gallery.map((item, i) => (
                <tr key={item.id}>
                  <td>{i + 1}</td>

                  <td>
                    <img
                      src={`http://localhost:5000/images/${item.image}`}
                      alt="gallery"
                      style={{ width: 80, borderRadius: "6px" }}
                    />
                  </td>

                  {/* REPLACE BUTTON */}
                  <td>
                    <button
                      className="btn btn-warning"
                      data-bs-toggle="modal"
                      data-bs-target="#replaceModal"
                      onClick={() => openReplaceModal(item)}
                    >
                      Replace
                    </button>
                  </td>

                  {/* DELETE */}
                  <td>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDelete(item.id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>
      </div>

      {/* ================= ADD MODAL ================= */}
      <div className="modal fade" id="galleryModal">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5>Add Image</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body text-center">

              <input type="file" onChange={handleFile} />

              <div
                className="mt-3 d-flex align-items-center justify-content-center"
                style={{
                  height: "200px",
                  border: "2px dashed #ccc",
                  borderRadius: "10px"
                }}
              >
                {preview ? (
                  <img
                    src={preview}
                    alt="preview"
                    style={{ maxHeight: "100%", maxWidth: "100%" }}
                  />
                ) : (
                  <span className="text-muted">No image selected</span>
                )}
              </div>

            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>

              <button
                className="btn btn-success"
                onClick={handleAdd}
                data-bs-dismiss="modal"
              >
                Upload
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* ================= REPLACE MODAL ================= */}
      <div className="modal fade" id="replaceModal">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5>Replace Image</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body text-center">

              <input type="file" onChange={handleReplaceFile} />

              <div
                className="mt-3 d-flex align-items-center justify-content-center"
                style={{
                  height: "200px",
                  border: "2px dashed #ccc",
                  borderRadius: "10px"
                }}
              >
                {replacePreview ? (
                  <img
                    src={replacePreview}
                    alt="preview"
                    style={{ maxHeight: "100%", maxWidth: "100%" }}
                  />
                ) : (
                  <span className="text-muted">No image selected</span>
                )}
              </div>

            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>

              <button
                className="btn btn-warning"
                onClick={handleReplaceUpload}
                data-bs-dismiss="modal"
              >
                Replace Image
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default ManageGallery;