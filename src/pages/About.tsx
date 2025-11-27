import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './About.css';

type Testimonial = {
  id: number;
  name: string;
  role: string;
  avatar: string;
  message: string;
};

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Jane Mwangi',
    role: 'Food Blogger',
    avatar: 'https://images.unsplash.com/photo-1658909835269-e76abd3ffb5d?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=387',
    message: 'Mama Joy’s Place has the most authentic flavors! Every meal feels like home.',
  },
  {
    id: 2,
    name: 'David Kimani',
    role: 'Chef',
    avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=871',
    message: 'Amazing quality and service. I recommend Mama Joy’s to all food lovers.',
  },
  {
    id: 3,
    name: 'Sophia Otieno',
    role: 'Entrepreneur',
    avatar: 'https://images.unsplash.com/photo-1744040866587-e3ac6dcde112?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=453',
    message: 'The atmosphere and food at Mama Joy’s Place make every visit special.',
  },
];

const About: React.FC = () => {
  return (
    <div className="about-page">
      <Navbar />

      {/* Hero Section */}
      <div className="about-hero">
        <h1>About Mama Joy's Place</h1>
        <p>Delighting taste buds since 2020 with fresh, authentic, and delicious meals.</p>
      </div>

      {/* Our Story */}
      <section className="about-story">
        <div className="container">
          <h2>Our Story</h2>
          <p>
            Mama Joy's Place started with a passion for fresh, home-cooked meals made with love and care. 
            Our mission is to bring authentic flavors to your table while providing an exceptional dining experience. 
            From farm to fork, we carefully select ingredients and craft each meal to perfection.
          </p>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials">
        <div className="container">
          <h2>What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map(testimonial => (
              <div key={testimonial.id} className="testimonial-card">
                <img src={testimonial.avatar} alt={testimonial.name} />
                <h3>{testimonial.name}</h3>
                <p className="role">{testimonial.role}</p>
                <p className="message">"{testimonial.message}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
