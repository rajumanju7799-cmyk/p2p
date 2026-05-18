import { useEffect, useState } from "react";
import axios from "axios";

import ReactQuill from "react-quill-new";
import "react-quill-new/dist/quill.snow.css";

function ManageAbout() {

  const [about, setAbout] = useState({
    id: null,
    title: "",
    description: ""
  });

  const [cards, setCards] = useState([]);

  const [newCard, setNewCard] = useState({
    title: "",
    description: "",
    icon: ""
  });

  const [editingId, setEditingId] = useState(null);
  const [editCard, setEditCard] = useState({
    title: "",
    description: "",
    icon: ""
  });

  // ================= FETCH DATA =================
  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const aboutRes = await axios.get("http://localhost:5000/about");

      console.log("ABOUT API:", aboutRes.data);

      // ✅ handle array OR object
      const data = Array.isArray(aboutRes.data)
        ? aboutRes.data[0]
        : aboutRes.data;

      setAbout({
        id: data?.id ?? null,
        title: data?.title ?? "",
        description: data?.description ?? ""
      });

      const cardsRes = await axios.get("http://localhost:5000/about-cards");
      setCards(cardsRes.data);

    } catch (err) {
      console.log(err);
    }
  };

  // ================= UPDATE ABOUT =================
  const handleUpdateAbout = async () => {
    try {
      if (!about.id) {
        alert("ID missing ❌ (Check your API data)");
        console.log("About state:", about);
        return;
      }

      await axios.put(`http://localhost:5000/about/${about.id}`, {
        title: about.title,
        description: about.description
      });

      alert("Updated About ✅");
      fetchData();

    } catch (err) {
      console.log(err);
    }
  };

  // ================= ADD CARD =================
  const handleAddCard = async () => {
    try {
      if (!newCard.title || !newCard.description) {
        return alert("Fill all fields");
      }

      await axios.post("http://localhost:5000/about-cards", newCard);

      alert("Card Added ✅");

      setNewCard({
        title: "",
        description: "",
        icon: ""
      });

      fetchData();

    } catch (err) {
      console.log(err);
    }
  };

  // ================= DELETE =================
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this card?")) return;

    try {
      await axios.delete(`http://localhost:5000/about-cards/${id}`);
      alert("Deleted ❌");
      fetchData();
    } catch (err) {
      console.log(err);
    }
  };

  // ================= EDIT =================
  const startEdit = (card) => {
    setEditingId(card.id);
    setEditCard({ ...card });
  };

  const handleUpdateCard = async () => {
    try {
      await axios.put(
        `http://localhost:5000/about-cards/${editingId}`,
        editCard
      );

      alert("Updated ✅");
      fetchData();

    } catch (err) {
      console.log(err);
    }
  };

  // ================= QUILL TOOLBAR =================
  const modules = {
    toolbar: [
      ["bold", "italic", "underline"],
      [{ header: [1, 2, false] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["link"]
    ]
  };

  return (
    <div className="container-fluid py-4 admin-layout">

      {/* ================= ABOUT SECTION ================= */}
      <div className="row">
        <div className="col-lg-12 mb-4">
          <div className="card shadow-sm border-0">
            <div className="card-body">

              <h5 className="mb-3">About Section</h5>

              <input
                type="text"
                className="form-control mb-3"
                placeholder="Title"
                value={about.title}
             onChange={(e) =>
  setAbout(prev => ({ ...prev, title: e.target.value }))
}
              />

              {/* ✅ WYSIWYG EDITOR */}
              <ReactQuill
                theme="snow"
                value={about.description}
                onChange={(value) =>
  setAbout(prev => ({ ...prev, description: value }))
}
                modules={modules}
                className="mb-3"
              />

              <button
                className="btn btn-success"
                onClick={handleUpdateAbout}
                style={{width:"12%"}}
              >
                Update About
              </button>

            </div>
          </div>
        </div>
      </div>

      {/* ================= CARDS TABLE ================= */}
      <div className="card shadow-sm border-0">
        <div className="card-body">

          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="mb-0">Cards List</h5>

            <button
              className="btn btn-success"
              data-bs-toggle="modal"
              data-bs-target="#addModal"
              style={{width:"12%"}}
            >
              + Add Card
            </button>
          </div>

          <div className="table-responsive">
            <table className="table table-bordered table-hover align-middle text-center">

              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Icon</th>
                  <th>Title</th>
                  <th>Description</th>
                  <th colSpan="2">Actions</th>
                </tr>
              </thead>

              <tbody>
                {cards.map((card, index) => (
                  <tr key={card.id}>
                    <td>{index + 1}</td>

                    <td>
                      <i className={`${card.icon} fs-4 text-primary`}></i>
                    </td>

                    <td>{card.title}</td>
                    <td>{card.description}</td>

                    <td>
                      <button
                        className="btn btn-sm btn-primary me-2"
                        data-bs-toggle="modal"
                        data-bs-target="#editModal"
                        onClick={() => startEdit(card)}
                      >
                        Edit
                      </button>
                    </td>

                    <td>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(card.id)}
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
      </div>
     <div className="modal fade" id="addModal">
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5>Add Card</h5>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>

            <div className="modal-body">

              <input
                className="form-control mb-2"
                placeholder="Icon"
                value={newCard.icon}
                onChange={(e) =>
                  setNewCard({ ...newCard, icon: e.target.value })
                }
              />

              <input
                className="form-control mb-2"
                placeholder="Title"
                value={newCard.title}
                onChange={(e) =>
                  setNewCard({ ...newCard, title: e.target.value })
                }
              />

              <textarea
                className="form-control"
                placeholder="Description"
                value={newCard.description}
                onChange={(e) =>
                  setNewCard({ ...newCard, description: e.target.value })
                }
              />

            </div>

            <div className="modal-footer">
              <button className="btn btn-secondary" data-bs-dismiss="modal">
                Cancel
              </button>

              <button
                className="btn btn-success"
                onClick={handleAddCard}
                data-bs-dismiss="modal"
              >
                Add
              </button>
            </div>

          </div>
        </div>
      </div>

   
    </div>
  );
}

export default ManageAbout; 