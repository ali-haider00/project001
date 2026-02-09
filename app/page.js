// HomePage.jsx

"use client"
import NavBar from '@/components/NavBar';
import React, { useState, useEffect } from 'react';


// Hero Section with Slider
const Hero = () => {
  const slides = [
    { id: 1, image: 'https://via.placeholder.com/1200x600?text=Car+Model+1', title: 'Luxury Sedan', description: 'Experience the thrill of driving.' },
    { id: 2, image: 'https://via.placeholder.com/1200x600?text=Car+Model+2', title: 'Sports Coupe', description: 'Speed and style combined.' },
    { id: 3, image: 'https://via.placeholder.com/1200x600?text=Car+Model+3', title: 'Family SUV', description: 'Comfort for every journey.' },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <section style={{ position: 'relative', height: '600px', overflow: 'hidden' }}>
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `url(${slide.image})`,
            backgroundSize: 'cover',
            opacity: index === currentSlide ? 1 : 0,
            transition: 'opacity 1s ease-in-out',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            textAlign: 'center',
          }}
        >
          <div style={{ animation: 'fadeIn 2s' }}>
            <h1 style={{ fontSize: '3rem' }}>{slide.title}</h1>
            <p style={{ fontSize: '1.5rem' }}>{slide.description}</p>
            <button style={{ padding: '10px 20px', fontSize: '1rem', cursor: 'pointer' }}>Shop Now</button>
          </div>
        </div>
      ))}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

// About Section
const About = () => (
  <section style={{ padding: '50px 20px', textAlign: 'center', backgroundColor: '#f4f4f4' }}>
    <h2 style={{ fontSize: '2.5rem', animation: 'slideUp 1s' }}>About Our Car Marketplace</h2>
    <p style={{ maxWidth: '800px', margin: '20px auto', animation: 'fadeIn 1.5s' }}>
      We are the leading online platform for buying and selling cars. With a wide selection of vehicles from trusted dealers and private sellers, we make it easy to find your perfect ride. Our mission is to provide a seamless, transparent, and enjoyable car shopping experience.
    </p>
    <style>{`
      @keyframes slideUp {
        from { transform: translateY(50px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }
    `}</style>
  </section>
);

// Testimonials Section
const Testimonials = () => {
  const testimonials = [
    { id: 1, name: 'John Doe', text: 'Great selection and easy process!', rating: 5 },
    { id: 2, name: 'Jane Smith', text: 'Found my dream car here.', rating: 4 },
    { id: 3, name: 'Mike Johnson', text: 'Excellent customer service.', rating: 5 },
  ];

  return (
    <section style={{ padding: '50px 20px', backgroundColor: '#fff' }}>
      <h2 style={{ textAlign: 'center', fontSize: '2.5rem', animation: 'fadeIn 1s' }}>What Our Customers Say</h2>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            style={{
              width: '300px',
              margin: '20px',
              padding: '20px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              animation: 'zoomIn 1.5s',
            }}
          >
            <p>"{testimonial.text}"</p>
            <p>- {testimonial.name}</p>
            <p>Rating: {'★'.repeat(testimonial.rating)}</p>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes zoomIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

// Main HomePage Component
const HomePage = () => (
  <div>
    <NavBar />
    <Hero />
    <About />
    <Testimonials />
  </div>
);

export default HomePage;