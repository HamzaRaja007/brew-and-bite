import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { OrderProvider } from './context/OrderContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import OrderCartDrawer from './components/OrderCartDrawer';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';
import BookTablePage from './pages/BookTablePage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <HashRouter>
      <OrderProvider>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-[#FBF8F3] text-[#231B15]">
          <Navbar />
          <OrderCartDrawer />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/book" element={<BookTablePage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </OrderProvider>
    </HashRouter>
  );
}
