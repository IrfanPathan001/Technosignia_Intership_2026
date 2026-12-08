
function Contact() {
  return (
    <div className="container">
      <div className="contact-card">
        <h1>Contact Us</h1>

        <form>
          <input type="text" placeholder="Enter your name" />
          <input type="email" placeholder="Enter your email" />
          <textarea placeholder="Enter your message"></textarea>

          <button type="button" className="btn">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
