import "../css/Style.css";
import { useEffect, useState } from "react";
import axios from "axios";

function Contact() {

  const [info, setInfo] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/contact-info")
      .then(res => setInfo(res.data))
      .catch(err => console.log(err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    // remove error while typing
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    let newErrors = {};

    if (!form.name) newErrors.name = "Name is required";

    if (!form.email) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(form.email)) {
        newErrors.email = "Invalid email";
      }
    }

    if (!form.phone) newErrors.phone = "Phone is required";
    if (!form.message) newErrors.message = "Message is required";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    axios.post("http://localhost:5000/contact", form)
      .then(() => {
        setSuccess("Message sent successfully ✅");
        setForm({ name: "", email: "", phone: "", message: "" });
        setErrors({});
      })
      .catch(err => {
        console.log(err);
      });
  };

  return (
    <section id="contact" className="section contact-section">

      <div className="content-box">
        <h1 className="title">CONTACT US</h1>

        <p className="subtitle">
          We'd love to hear from you. Reach out to us anytime.
        </p>

        {/* INFO */}
        <div className="contact-grid">
          {info.map((item) => (
            <div className="contact-card" key={item.id}>
              <i className={item.icon}></i>
              <div>
                <h6>{item.title}</h6>
                <p>{item.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* FORM */}
        <h3 className="form-title">Send Us a Message</h3>

        {success && <p style={{ color: "green" }}>{success}</p>}

        <form className="contact-form" onSubmit={handleSubmit}>

          <div className="form-row">

            <div className="form-group">
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter your name"
              />
              {errors.name && <p style={{ color: "red", marginBottom:"0px" }}>{errors.name}</p>}
            </div>

            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
            </div>

          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder="Enter your phone number"
            />
            {errors.phone && <p style={{ color: "red" }}>{errors.phone}</p>}
          </div>

          <div className="form-group">
            <label>Message</label>
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Write your message here..."
            ></textarea>
            {errors.message && (
  <p className="error-text">{errors.message}</p>
)}
          </div>

          <button type="submit" className="send-btn">
            <i className="fas fa-paper-plane"></i> Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;