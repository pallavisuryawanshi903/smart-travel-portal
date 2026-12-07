
import React, { useState, useRef } from "react";
import "../styles/Contact.css";

function Contact() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        destination: "",
        travelDate: "",
        travelers: "1",
        message: ""
    });

    const [errors, setErrors] = useState({});
    const [success, setSuccess] = useState("");

    const nameRef = useRef(null);

    // Handle Input Changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setErrors({
            ...errors,
            [name]: ""
        });

        setSuccess("");
    };

    // Form Validation
    const validateForm = () => {

        let newErrors = {};

        if (!formData.name.trim()) {
            newErrors.name = "Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
        ) {
            newErrors.email = "Please enter a valid email address";
        }

        if (!formData.destination) {
            newErrors.destination = "Please select a destination";
        }

        if (!formData.travelDate) {
            newErrors.travelDate = "Travel date is required";
        } else {
            const selectedDate = new Date(
                formData.travelDate + "T00:00:00"
            );

            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (selectedDate < today) {
                newErrors.travelDate = "Please select a future date";
            }
        }

        if (!/^[1-9]\d*$/.test(formData.travelers)) {
            newErrors.travelers = "Enter at least 1 traveler";
        }

        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        }

        return newErrors;
    };

    // Handle Form Submission
    const handleSubmit = (e) => {

        e.preventDefault();

        const validationErrors = validateForm();

        if (Object.keys(validationErrors).length > 0) {

            setErrors(validationErrors);
            setSuccess("");

            nameRef.current?.focus();

            return;
        }

        setErrors({});

        setSuccess(
            `Thank you ${formData.name}! Your travel inquiry for ${formData.destination} has been submitted successfully.`
        );

        // Reset Form
        setFormData({
            name: "",
            email: "",
            destination: "",
            travelDate: "",
            travelers: "1",
            message: ""
        });
    };

    return (
        <div className="contact-page">

            {/* HERO SECTION */}

            <section className="contact-hero">

                <div className="contact-hero-content">

                    <span>WE ARE HERE TO HELP YOU</span>

                    <h1>Get In Touch With Us</h1>

                    <p>
                        Have questions about your next trip?
                        We would love to hear from you.
                    </p>

                </div>

            </section>

            {/* CONTACT SECTION */}

            <section className="contact-content">

                <div className="contact-heading">

                    <p>CONTACT US</p>

                    <h2>Let's Plan Your Next Journey</h2>

                    <span>
                        Get in touch with our team and make your
                        travel dreams come true.
                    </span>

                </div>

                <div className="contact-container">

                    {/* CONTACT INFORMATION */}

                    <div className="contact-info">

                        <h2>Contact Information</h2>

                        <p className="contact-info-text">
                            We are always ready to help you
                            with your travel plans.
                        </p>

                        <div className="contact-info-card">
                            <div className="contact-icon">📧</div>
                            <div>
                                <h3>Email Support</h3>
                                <p>Send us your travel queries anytime.</p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-icon">🌍</div>
                            <div>
                                <h3>Travel Assistance</h3>
                                <p>Get help choosing your perfect destination.</p>
                            </div>
                        </div>

                        <div className="contact-info-card">
                            <div className="contact-icon">💬</div>
                            <div>
                                <h3>Quick Support</h3>
                                <p>We are happy to answer your questions.</p>
                            </div>
                        </div>

                        <div className="contact-message">

                            <h3>Let's Explore The World!</h3>

                            <p>
                                Your next adventure starts with a
                                simple travel inquiry.
                            </p>

                        </div>

                    </div>

                    {/* TRAVEL INQUIRY FORM */}

                    <div className="contact-form-box">

                        <h2>Travel Inquiry Form ✈️</h2>

                        <p className="form-description">
                            Tell us about your dream trip.
                            Fill out the details below!
                        </p>

                        <form onSubmit={handleSubmit} noValidate>

                            {/* NAME */}

                            <label>Full Name *</label>

                            <input
                                ref={nameRef}
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                value={formData.name}
                                onChange={handleChange}
                                aria-invalid={!!errors.name}
                                required
                            />

                            {errors.name && (
                                <p className="error-message" role="alert">
                                    ⚠️ {errors.name}
                                </p>
                            )}

                            {/* EMAIL */}

                            <label>Email Address *</label>

                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={formData.email}
                                onChange={handleChange}
                                aria-invalid={!!errors.email}
                                required
                            />

                            {errors.email && (
                                <p className="error-message" role="alert">
                                    ⚠️ {errors.email}
                                </p>
                            )}

                            {/* DESTINATION */}

                            <label>Choose Destination *</label>

                            <select
                                name="destination"
                                value={formData.destination}
                                onChange={handleChange}
                                aria-invalid={!!errors.destination}
                                required
                            >

                                <option value="">
                                    Select your destination
                                </option>

                                <option value="Bali">Bali</option>
                                <option value="Paris">Paris</option>
                                <option value="Swiss Alps">Swiss Alps</option>
                                <option value="Goa">Goa</option>
                                <option value="Dubai">Dubai</option>

                            </select>

                            {errors.destination && (
                                <p className="error-message" role="alert">
                                    ⚠️ {errors.destination}
                                </p>
                            )}

                            {/* TRAVEL DATE */}

                            <label>Travel Date *</label>

                            <input
                                type="date"
                                name="travelDate"
                                min={new Date().toLocaleDateString("en-CA")}
                                value={formData.travelDate}
                                onChange={handleChange}
                                aria-invalid={!!errors.travelDate}
                                required
                            />

                            {errors.travelDate && (
                                <p className="error-message" role="alert">
                                    ⚠️ {errors.travelDate}
                                </p>
                            )}

                            {/* NUMBER OF TRAVELERS */}

                            <label>Number of Travelers *</label>

                            <input
                                type="number"
                                name="travelers"
                                min="1"
                                placeholder="Enter number of travelers"
                                value={formData.travelers}
                                onChange={handleChange}
                                aria-invalid={!!errors.travelers}
                                required
                            />

                            {errors.travelers && (
                                <p className="error-message" role="alert">
                                    ⚠️ {errors.travelers}
                                </p>
                            )}

                            {/* MESSAGE */}

                            <label>Your Message *</label>

                            <textarea
                                name="message"
                                placeholder="Tell us about your travel requirements..."
                                value={formData.message}
                                onChange={handleChange}
                                rows="5"
                                aria-invalid={!!errors.message}
                                required
                            />

                            {errors.message && (
                                <p className="error-message" role="alert">
                                    ⚠️ {errors.message}
                                </p>
                            )}

                            {/* SUCCESS MESSAGE */}

                            {success && (
                                <div className="success-message" role="status">
                                    ✅ {success}
                                </div>
                            )}

                            {/* SUBMIT BUTTON */}

                            <button type="submit">
                                Submit Inquiry →
                            </button>

                        </form>

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Contact;
