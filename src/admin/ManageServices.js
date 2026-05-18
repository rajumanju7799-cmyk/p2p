import { useEffect, useState } from "react";
import axios from "axios";

function ManageServices() {

  const [services, setServices] = useState([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "",
    badge_color: ""
  });

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = () => {
    axios.get("http://localhost:5000/services")
      .then(res => setServices(res.data));
  };

  // FILE CHANGE
  const handleFile = (e) => {
    const f = e.target.files[0];
    setFile(f);
    if (f) setPreview(URL.createObjectURL(f));
  };

  // ADD
  const handleAdd = () => {
    const formData = new FormData();

    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });

    formData.append("image", file);

    axios.post("http://localhost:5000/services", formData)
      .then(() => {
        alert("Added ✅");
        fetchData();
        resetForm();
      });
  };

  // EDIT OPEN
  const startEdit = (item) => {
    setEditingId(item.id);
    setForm(item);
    setPreview(`http://localhost:5000/images/${item.image}`);
  };

  // UPDATE
  const handleUpdate = () => {
    const formData = new FormData();

    Object.keys(form).forEach(key => {
      formData.append(key, form[key]);
    });

    if (file) formData.append("image", file);

    axios.put(`http://localhost:5000/services/${editingId}`, formData)
      .then(() => {
        alert("Updated ✅");
        fetchData();
        resetForm();
      });
  };

  // DELETE
  const handleDelete = (id) => {
    if (!window.confirm("Delete?")) return;

    axios.delete(`http://localhost:5000/services/${id}`)
      .then(() => fetchData());
  };

  const resetForm = () => {
    setForm({ title: "", description: "", status: "", badge_color: "" });
    setFile(null);
    setPreview(null);
    setEditingId(null);
  };

  return (
    <div className="container-fluid py-4">
<div className="d-flex justify-content-between align-items-center mb-3">

      <h2 className="fw-bold mb-3">Manage Services</h2>

      {/* ADD BUTTON */}
      <button
        className="btn btn-success mb-3 adding-btn"
        data-bs-toggle="modal"
        data-bs-target="#serviceModal"
        onClick={resetForm}
      >
        + Add Service
      </button>
</div>
      {/* TABLE */}
      <div className="card shadow-sm custom-car-height">
        <div className="card-body table-responsive">

          <table className="table table-bordered align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Image</th>
                <th>Title</th>
                <th>Status</th>
                <th>Edit</th>
                <th>Delete</th>
              </tr>
            </thead>

            <tbody>
              {services.map((item, i) => (
                <tr key={item.id}>
                  <td>{i + 1}</td>

                  <td>
                    <img
                      src={`http://localhost:5000/images/${item.image}`}
                      style={{ width: 60 }}
                    />
                  </td>

                  <td>{item.title}</td>

                  <td>
                    <span className={`badge ${item.badge_color}`}>
                      {item.status}
                    </span>
                  </td>

                  <td>
                    <button
                      className="btn btn-primary btn-sm"
                      data-bs-toggle="modal"
                      data-bs-target="#serviceModal"
                      onClick={() => startEdit(item)}
                    >
                      Edit
                    </button>
                  </td>

                  <td>
                    <button
                      className="btn btn-danger btn-sm"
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

      {/* MODAL */}
      <div className="modal fade" id="serviceModal">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h5>{editingId ? "Edit Service" : "Add Service"}</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body row">

              {/* FORM */}
              <div className="col-md-6">

                <input
                  className="form-control mb-2"
                  placeholder="Title"
                  value={form.title}
                  onChange={e => setForm({ ...form, title: e.target.value })}
                />

               <select
  className="form-control mb-2"
  value={form.status}
  onChange={(e) => {
    const value = e.target.value;

    let badge = "";
    if (value === "Completed") badge = "bg-success";
    if (value === "In Progress") badge = "bg-warning";

    setForm({
      ...form,
      status: value,
      badge_color: badge
    });
  }}
>
  <option value="">Select Status</option>
  <option value="Completed">Completed & In Progress</option>
  <option value="In Progress">In Progress</option>
</select>

                <textarea
                  className="form-control mb-2"
                  placeholder="Description"
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                />

                <input type="file" onChange={handleFile} />

              </div>

              {/* LIVE PREVIEW */}
              <div className="col-md-6">

                <div className="service-card p-3 border rounded ">

                  {preview && (
                    <img src={preview} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
                  )}

                  <span className={`badge ${form.badge_color} mt-2`}>
                    {form.status || "Status"}
                  </span>

                  <h5 className="mt-2">{form.title || "Title"}</h5>

                  <p>{form.description || "Description..."}</p>

                </div>

              </div>

            </div>

            <div className="modal-footer">
              <div className="row">
  <div className="col-md-6 col-12">
       <button className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
  </div>

  <div className="col-md-6 col-12">
    <button
                className="btn btn-success"
                onClick={editingId ? handleUpdate : handleAdd}
                data-bs-dismiss="modal"
              >
                {editingId ? "Update" : "Add"}
              </button>
  </div>
</div>
          

             
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default ManageServices;