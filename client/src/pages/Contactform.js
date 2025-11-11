import { useForm } from "@formspree/react";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
function Contactform() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  const handleSubmit = async () => {
    try {
      setLoading(true);
      const data = await axios.post("http://localhost:5000/contact", formData);
      if (data.status === 200) {
        alert(`Please check your email`);
        navigate("/");
      }
      setLoading(false);
    } catch (err) {
      const message =
        err.response.data.message || err.message || "Unknown Error";
      alert(`Error: ${message}`);
    }
  };
  return (
    <form onSubmit={handleSubmit} className="contact-form-items">
      <div className="row g-4">
        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".3s">
          <div className="form-clt">
            <span>Your name*</span>
            <input
              type="text"
              name="name"
              id="name"
              placeholder="Your Name"
              required
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
          <div className="form-clt">
            <span>Your Email*</span>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Your Email"
              required
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
          <div className="form-clt">
            <span>Your Phone*</span>
            <input
              type="text"
              name="phone"
              id="phone"
              placeholder="Your Phone"
              required
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
          <div className="form-clt">
            <span>Subject*</span>
            <input
              type="text"
              name="subject"
              id="subject"
              placeholder="Subject"
              required
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="col-lg-12 wow fadeInUp" data-wow-delay=".7s">
          <div className="form-clt">
            <span>Write Message*</span>
            <textarea
              name="message"
              id="message"
              placeholder="Write Message"
              required
              onChange={handleChange}
            ></textarea>
          </div>
        </div>
        <div className="col-lg-7 wow fadeInUp" data-wow-delay=".9s">
          <button type="submit" disabled={loading} className="theme-btn">
            {loading ? "Sending..." : "Send Message"}
            <i className="fa-solid fa-arrow-right-long"></i>
          </button>
        </div>
      </div>
    </form>
  );
}

export default Contactform;
