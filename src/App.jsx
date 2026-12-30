import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import About from './pages/About';
import PaediatricOT from './pages/PaediatricOT';
import AdultRehab from './pages/AdultRehab';
import Faqs from './pages/Faqs';
import Appointments from './pages/Appointments';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-surface text-charcoal-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/paediatric-ot" element={<PaediatricOT />} />
              <Route path="/adult-rehabilitation" element={<AdultRehab />} />
              <Route path="/faqs" element={<Faqs />} />
              <Route path="/appointments" element={<Appointments />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}