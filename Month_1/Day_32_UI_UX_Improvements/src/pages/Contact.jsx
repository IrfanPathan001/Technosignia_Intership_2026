import "../styles/Contact.css";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });

    setSuccess("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSuccess("Your message submitted successfully!");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    }
  };

  return (
    <section className="container section">
      <h2 className="section-title">Contact Us</h2>

      <form className="contact-form" onSubmit={handleSubmit}>
        {success && (
          <p className="form-success" role="status">
            {success}
          </p>
        )}

        <div className="form-group">
          <label htmlFor="name">Full Name</label>

          <input
            className="form-control"
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter your name"
            aria-invalid={Boolean(errors.name)}
          />

          {errors.name && (
            <p className="form-error">{errors.name}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>

          <input
            className="form-control"
            id="email"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            aria-invalid={Boolean(errors.email)}
          />

          {errors.email && (
            <p className="form-error">{errors.email}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="message">Message</label>

          <textarea
            className="form-control"
            id="message"
            name="message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your message"
            aria-invalid={Boolean(errors.message)}
          />

          {errors.message && (
            <p className="form-error">{errors.message}</p>
          )}
        </div>

        <button className="btn btn-primary" type="submit">
          Submit Message
        </button>
      </form>
    </section>
  );
}

export default Contact;
