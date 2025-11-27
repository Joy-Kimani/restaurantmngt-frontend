import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './Contact.css';

type ContactFormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const Contact: React.FC = () => {
  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setFormValues(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formValues);
    alert('Thank you for reaching out! We will get back to you soon.');
    setFormValues({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page">
      <Navbar />
      <div className="contact-hero">
        <h1>Contact Mama Joy's Place</h1>
        <p>We’d love to hear from you! Fill out the form below and we’ll get in touch.</p>
      </div>

      <div className="contact-container">
        {/* Contact Form */}
        <div className="contact-form-wrapper">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h2>Send us a Message</h2>

            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input
                type="text"
                id="name"
                placeholder="Your Name"
                value={formValues.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                placeholder="Your Email"
                value={formValues.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                placeholder="Subject"
                value={formValues.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                placeholder="Your Message"
                value={formValues.message}
                onChange={handleChange}
                rows={6}
                required
              />
            </div>

            <button type="submit" className="contact-btn">Send Message</button>
          </form>
        </div>

        {/* Contact Info & Map */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>📍 123 Main Street, Nairobi, Kenya</p>
          <p>📞 +254 700 000 000</p>
          <p>✉️ contact@mamesplace.com</p>

          <div className="map-placeholder">
            <p>https://maps.app.goo.gl/9AYSWskbakG36yDh9</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Contact;
