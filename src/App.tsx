import React, { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ConsultationModal, PolicyModal } from './components/Modals';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ExpertisePage } from './pages/ExpertisePage';
import { ProductsPage } from './pages/ProductsPage';
import { FrameworksPage } from './pages/FrameworksPage';
import { PartnersPage } from './pages/PartnersPage';
import { CustomersPage } from './pages/CustomersPage';
import { EventsPage } from './pages/EventsPage';
import { AboutPage } from './pages/AboutPage';
import { CareersPage } from './pages/CareersPage';
import { ContactPage } from './pages/ContactPage';
import { PolicyPage } from './pages/PolicyPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-white text-slate-900">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServicesPage />} />
              <Route path="/expertise" element={<ExpertisePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductsPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/our-partners" element={<PartnersPage />} />
              <Route path="/our-customers" element={<CustomersPage />} />
              <Route path="/our-frameworks" element={<FrameworksPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/events" element={<EventsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/policies/:slug" element={<PolicyPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <PolicyModal />
          <ConsultationModal />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
};

export default App;
