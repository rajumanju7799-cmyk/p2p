import { useEffect, useState } from "react";
import axios from "axios";

function ManageContactInfo() {

  const [info, setInfo] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchInfo();
  }, []);

  const fetchInfo = () => {
    axios.get("http://localhost:5000/contact-info")
      .then(res => setInfo(res.data));
  };

  const handleUpdate = (item) => {
    if (!item) return;

    axios.put(`http://localhost:5000/contact-info/${item.id}`, {
      title: item.title,
      value: item.value
    })
    .then(() => {
      alert("Updated ✅");
      fetchInfo();
      setSelected(null);
    });
  };

  return (
    <div className="container-fluid py-4">

      <h2 className="fw-bold mb-4">Contact Information</h2>

      <div className="card shadow-sm custom-car-height">
        <div className="card-body">

          <div className="table-responsive">
            <table className="table table-bordered text-center align-middle">

              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Title</th>
                  <th>Value</th>
                  <th>Edit</th>
                </tr>
              </thead>

              <tbody>
                {info.map((item, i) => (
                  <tr key={item.id}>
                    <td>{i + 1}</td>
                    <td>{item.title}</td>
                    <td>{item.value}</td>

                    <td>
                      <button
                        className="btn btn-outline-primary btn-sm"
                        data-bs-toggle="modal"
                        data-bs-target="#editModal"
                        onClick={() => setSelected({ ...item })}
                      >
                        Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>

        </div>
      </div>

      {/* EDIT MODAL */}
      <div className="modal fade" id="editModal">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5>Edit Contact Info</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">
              {selected && (
                <>
                  <input
                    className="form-control mb-2"
                    value={selected.title}
                    onChange={(e) =>
                      setSelected({ ...selected, title: e.target.value })
                    }
                  />

                  <input
                    className="form-control"
                    value={selected.value}
                    onChange={(e) =>
                      setSelected({ ...selected, value: e.target.value })
                    }
                  />
                </>
              )}
            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Close
              </button>

              <button
                className="btn btn-success"
                data-bs-dismiss="modal"
                onClick={() => handleUpdate(selected)}
              >
                Save
              </button>
            </div>

          </div>
        </div>
      </div>

    </div>
  );
}

export default ManageContactInfo;