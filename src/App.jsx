import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Archives from '@/pages/Archives';
import FreshProduce from '@/pages/FreshProduce';
import TheCipher from '@/pages/TheCipher';
import About from '@/pages/About';
import Contact from '@/pages/Contact';
import Submissions from '@/pages/Submissions';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/archives" element={<Archives />} />
            <Route path="/fresh-produce" element={<FreshProduce />} />
            <Route path="/the-cipher" element={<TheCipher />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/submissions" element={<Submissions />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </Router>
  );
}

export default App;
