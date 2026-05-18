import { useEffect, useState } from "react";
import axios from "axios";

function ManageContact() {

  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = () => {
    axios.get("http://localhost:5000/contact-messages")
      .then(res => setMessages(res.data));
  };

  // DELETE MESSAGE
  const handleDelete = (id) => {
    if (!window.confirm("Delete message?")) return;

    axios.delete(`http://localhost:5000/contact-messages/${id}`)
      .then(() => fetchMessages());
  };

  return (
    <div className="container-fluid py-4">

      <h2 className="mb-4 fw-bold">Reserved Messages</h2>

      <div className="card shadow-sm custom-car-height">
        <div className="card-body">

          <div className="table-responsive">
            <table className="table table-bordered text-center align-middle">

              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Message</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {messages.map((msg, i) => (
                  <tr key={msg.id}>
                    <td>{i + 1}</td>
                    <td>{msg.name}</td>
                    <td>{msg.email}</td>
                    <td>{msg.phone}</td>
                    <td style={{ maxWidth: "250px" }}>{msg.message}</td>

                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(msg.id)}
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

    </div>
  );
}

export default ManageContact;