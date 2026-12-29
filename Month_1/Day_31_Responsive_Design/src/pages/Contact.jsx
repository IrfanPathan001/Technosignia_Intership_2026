function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been submitted.");
    e.target.reset();
  };

  return (
    <section className="page-container">
      <h1 className="page-title">Contact Us</h1>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          required
        />

        <input
          type="tel"
          placeholder="Enter phone number"
        />

        <select defaultValue="" required>
          <option value="" disabled>Select Package</option>
          <option>Basic Package</option>
          <option>Standard Package</option>
          <option>Premium Package</option>
        </select>

        <textarea
          placeholder="Enter your message"
          required
        />

        <button type="submit">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;