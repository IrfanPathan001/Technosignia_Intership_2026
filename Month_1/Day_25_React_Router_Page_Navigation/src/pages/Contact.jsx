

import { useState } from 'react';

function Contact() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [success, setSuccess] = useState(false);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });

        setSuccess(false);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
            alert('Please fill in all fields.');
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            alert('Please enter a valid email address.');
            return;
        }

        setSuccess(true);

        setForm({
            name: '',
            email: '',
            message: ''
        });
    };

    return (
        <div className="page-container">

            <div className="page-header">
                <h1>Contact Us</h1>
                <p>Have questions? We'd love to hear from you.</p>
            </div>

            <div className="contact-card">

                {success && (
                    <p className="success">
                        Your message has been submitted successfully!
                    </p>
                )}

                <form onSubmit={handleSubmit}>

                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <label>Message</label>
                    <textarea
                        name="message"
                        placeholder="Write your message"
                        value={form.message}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        Send Message
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Contact;
