import './index.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useScrollReveal } from './hooks/useScrollReveal';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import SparePartsPage from './pages/SparePartsPage';
import RatingsPage from './pages/RatingsPage';
import {BlogListPage, BlogPostPage} from './pages/BlogPage';
import FAQPage from './pages/FAQPage';
import ContactPage from './pages/ContactPage';

function MainLayout({ children }) {
  useScrollReveal();
  return (
    <>
      <Navbar />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
        <Route path="/about" element={<MainLayout><AboutPage /></MainLayout>} />
        <Route path="/services" element={<MainLayout><ServicesPage /></MainLayout>} />
        <Route path="/spare-parts" element={<MainLayout><SparePartsPage /></MainLayout>} />
        <Route path="/ratings" element={<MainLayout><RatingsPage /></MainLayout>} />
        <Route path="/blog" element={<MainLayout><BlogListPage /></MainLayout>} />
        <Route path="/blog/:slug" element={<MainLayout><BlogPostPage /></MainLayout>} />
        <Route path="/faq" element={<MainLayout><FAQPage /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><ContactPage /></MainLayout>} />
      </Routes>
    </Router>
  );
}
