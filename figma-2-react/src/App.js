import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom';

import './App.css';
import './style/normalize.css'
import About from './About/About';
import CTA from './Cta/Cta';
import Hero from './HERO/Hero'

import Footer from './Footer/Footer';
import Header from './Header/Header';

function App() {
  return (
    <BrowserRouter>
      <Header/>
      <main>
          <Routes>
            <Route path="/" element={<Hero />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<CTA />} />
          </Routes>
        </main>
      <Footer/>
    </BrowserRouter>
  );
}

export default App;