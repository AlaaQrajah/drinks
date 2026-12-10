import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Container from '../components/Container';
import '../../styles/MainLayout.css';

const MainLayout = ({ children }) => {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-layout">
      <Navbar />
      <main className="main-content page-layout">
        <Container>{children}</Container>
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
