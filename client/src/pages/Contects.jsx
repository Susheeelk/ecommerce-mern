import React, { useState } from "react";
import { toast } from "react-toastify";
import axios from "../api/axios"; // same axios instance you use in other features

const Contact = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, subject, message } = formData;

        if (!name || !email || !subject || !message) {
            toast.error("Please fill in all fields!");
            return;
        }

        try {
            setLoading(true);
            // API call example — backend endpoint: POST /api/contact
            await axios.post("/api/contact", formData);
            toast.success("Your message has been sent successfully!");
            setFormData({ name: "", email: "", subject: "", message: "" });
        } catch (error) {
            toast.error(error.response?.data?.message || "Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 py-10 px-4 flex flex-col items-center pt-12">
            <div className="max-w-5xl w-full bg-white shadow-lg rounded-2xl overflow-hidden grid md:grid-cols-2">
                {/* Left Side - Info */}
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white p-8 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
                    <p className="text-orange-100 mb-6">
                        We’d love to hear from you! Whether you have a question, feedback, or
                        just want to say hello — drop us a message and we’ll get back soon.
                    </p>

                    <div className="space-y-3">
                        <p className="flex items-center gap-2">
                            📞 <span>+91 98765 43210</span>
                        </p>
                        <p className="flex items-center gap-2">
                            📧 <span>support@quickcart.com</span>
                        </p>
                        <p className="flex items-center gap-2">
                            📍 <span>New Delhi, India</span>
                        </p>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div className="p-8">
                    <h3 className="text-2xl font-bold text-gray-800 mb-6">
                        Send us a Message
                    </h3>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Your full name"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your@email.com"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Subject</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                placeholder="Subject of your message"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-1">Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                placeholder="Write your message here..."
                                rows="5"
                                className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-orange-500 outline-none resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full py-3 rounded-lg font-semibold text-white transition-all duration-300 ${loading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-orange-500 hover:bg-orange-600"
                                }`}
                        >
                            {loading ? "Sending..." : "Send Message"}
                        </button>
                    </form>
                </div>
            </div>

            {/* Map Section */}
            <div className="mt-12 w-full max-w-5xl rounded-2xl overflow-hidden shadow-lg">
                <iframe
                    title="QuickCart Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.663768214777!2d77.21953037472048!3d28.61115317567065!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2cda8c6d5d9%3A0x6b6e52bfa109b1b!2sConnaught%20Place%2C%20New%20Delhi!5e0!3m2!1sen!2sin!4v1697350020203!5m2!1sen!2sin"
                    width="100%"
                    height="350"
                    allowFullScreen=""
                    loading="lazy"
                    className="border-0"
                ></iframe>
            </div>
        </div>
    );
};

export default Contact;
