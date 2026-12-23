import { useState } from 'react';

function App() {
    const [form, setForm] = useState({
        name: '',
        email: '',
        destination: '',
        travelDate: '',
        travelers: '1',
        message: ''
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState(false);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ''
        });

        setSuccess(false);
    };

    // Validate form fields
    const validateForm = () => {
        let newErrors = {};

        if (!form.name.trim()) {
            newErrors.name = 'Name is required';
        }

        if (!form.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            newErrors.email = 'Enter a valid email';
        }

        if (!form.destination) {
            newErrors.destination = 'Select destination';
        }

        if (!form.travelDate) {
            newErrors.travelDate = 'Select travel date';
        }

        if (!form.travelers || Number(form.travelers) < 1) {
            newErrors.travelers = 'Enter valid travelers number';
        }

        if (!form.message.trim()) {
            newErrors.message = 'Message is required';
        }

        return newErrors;
    };

    // Submit form
    const handleSubmit = (e) => {
        e.preventDefault();

        const validationErrors = validateForm();

        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            setSuccess(true);

            setForm({
                name: '',
                email: '',
                destination: '',
                travelDate: '',
                travelers: '1',
                message: ''
            });
        }
    };

    return (
        <div className="container">
            <div className="form-card">

                <h1>Travel Inquiry Form</h1>

                <p>Plan your next beautiful journey with us!</p>

                {success && (
                    <div className="success">
                        Inquiry submitted successfully!
                    </div>
                )}

                <form onSubmit={handleSubmit} noValidate>

                    <label>Full Name *</label>
                    <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                    />
                    <span className="error">{errors.name}</span>

                    <label>Email *</label>
                    <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                    />
                    <span className="error">{errors.email}</span>

                    <label>Destination *</label>
                    <select
                        name="destination"
                        value={form.destination}
                        onChange={handleChange}
                    >
                        <option value="">Select Destination</option>
                        <option value="Goa">Goa</option>
                        <option value="Manali">Manali</option>
                        <option value="Kerala">Kerala</option>
                        <option value="Jaipur">Jaipur</option>
                        <option value="Kashmir">Kashmir</option>
                    </select>
                    <span className="error">{errors.destination}</span>

                    <label>Travel Date *</label>
                    <input
                        type="date"
                        name="travelDate"
                        value={form.travelDate}
                        onChange={handleChange}
                    />
                    <span className="error">{errors.travelDate}</span>

                    <label>Number of Travelers *</label>
                    <input
                        type="number"
                        name="travelers"
                        min="1"
                        value={form.travelers}
                        onChange={handleChange}
                    />
                    <span className="error">{errors.travelers}</span>

                    <label>Message *</label>
                    <textarea
                        name="message"
                        placeholder="Enter your travel requirements"
                        value={form.message}
                        onChange={handleChange}
                    />
                    <span className="error">{errors.message}</span>

                    <button type="submit">
                        Submit Inquiry
                    </button>

                </form>
            </div>
        </div>
    );
}

export default App;
