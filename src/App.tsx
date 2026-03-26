import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Apartments from './pages/Apartments';
import Contact from './pages/Contact';
import AboutUs from './pages/AboutUs';
import Amenities from './pages/Amenities';
import Features from './pages/Features';

export default function App() {
  return (
    <Router basename="/The_monolith-Porfolio">
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/apartments" element={<Apartments />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/amenities" element={<Amenities />} />
          <Route path="/features" element={<Features />} />
        </Routes>
      </Layout>
    </Router>
  );
}