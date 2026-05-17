import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ activePage }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <style>{`

        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        :root {
          --primary: #031632;
          --secondary: #775a19;
          --surface-container-low: #f0f3ff;
          --outline: rgba(117, 119, 126, 0.15);
          --container-max: 1280px;
          --text-muted: #6B7280;
        }



        .navbar {
          width: 100%;
          position: sticky;
          top: 0;
          z-index: 1000;
          background: #ffffff;
          box-shadow: 0 1px 8px rgba(0,0,0,0.08);
          border-bottom: 1px solid var(--outline);
        }

        .nav-container {
          max-width: var(--container-max);
          margin: 0 auto;
          height: 72px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 32px;
        }

        .logo {
          font-size: 22px;
          font-weight: 800;
          font-family: 'Manrope', sans-serif;
          color: var(--primary);
          letter-spacing: 1px;
          text-decoration: none;
        }

        .nav-links {
          display: none;
          gap: 28px;
          align-items: center;
        }

        .nav-links a {
          text-decoration: none;
          color: #444;
          font-size: 14px;
          font-weight: 500;
          transition: color 0.2s;
          padding-bottom: 4px;
        }

        .nav-links a:hover { color: var(--primary); }
        .nav-links a.active {
          color: var(--primary);
          font-weight: 700;
          border-bottom: 2px solid var(--secondary);
          padding-bottom: 2px;
        }

        /* --- Dropdown Program --- */
        .nav-item-dropdown {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          padding-bottom: 4px;
          cursor: pointer;
        }

        .dropdown-menu {
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          background: white;
          min-width: 200px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.1);
          border-radius: 8px;
          padding: 12px 0;
          display: none;
          z-index: 1001;
          border: 1px solid var(--outline);
          margin-top: 10px;
        }

        .dropdown-menu::before {
          content: '';
          position: absolute;
          top: -10px;
          left: 0;
          right: 0;
          height: 10px;
          background: transparent;
        }

        .nav-item-dropdown:hover .dropdown-menu {
          display: block;
        }

        .dropdown-menu a {
          display: block;
          padding: 12px 20px;
          color: var(--text-muted) !important;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s;
          border-bottom: none !important;
        }

        .dropdown-menu a:hover {
          background: var(--surface-container-low);
          color: var(--primary) !important;
          padding-left: 24px;
        }

        .arrow-icon {
          font-size: 18px !important;
          transition: transform 0.3s;
          color: var(--text-muted);
        }

        .nav-item-dropdown:hover .arrow-icon {
          transform: rotate(180deg);
          color: var(--primary);
        }

        .nav-right {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .btn-login {
          padding: 8px 20px;
          border: 1px solid #ddd;
          background: none;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          color: var(--primary);
        }

        .btn-login:hover { background: #f5f5f5; border-color: #ccc; }

        .menu-toggle {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: var(--primary);
        }

        .mobile-menu {
          background: white;
          padding: 20px 32px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          border-bottom: 1px solid var(--outline);
        }

        .mobile-menu a {
          text-decoration: none;
          color: #444;
          font-size: 15px;
          font-weight: 500;
        }

        @media (min-width: 768px) {
          .nav-links { display: flex; }
        }
        @media (max-width: 768px) {
          .menu-toggle { display: block; }
        }
      `}</style>

      <nav className="navbar">
        <div className="nav-container">
          <Link to="/" className="logo">PPLI</Link>

          <div className="nav-links">
            <Link to="/" className={activePage === 'home' ? 'active' : ''}>Home</Link>
            <Link to="/profil" className={activePage === 'profil' ? 'active' : ''}>Profil</Link>
            
            <div className="nav-item-dropdown">
              <Link to="/program" className={activePage === 'program' ? 'active' : ''}>Program</Link>
              <span className="material-symbols-outlined arrow-icon">keyboard_arrow_down</span>
              <div className="dropdown-menu">
                <Link to="/program/pelatihan">Pelatihan & Sertifikasi</Link>
                <Link to="/program/seminar">Seminar & Workshop</Link>
              </div>
            </div>

            <Link to="/kalender" className={activePage === 'kalender' ? 'active' : ''}>Kalender</Link>
            <Link to="/berita" className={activePage === 'berita' ? 'active' : ''}>Berita</Link>
            <Link to="/contact" className={activePage === 'contact' ? 'active' : ''}>Contact</Link>
          </div>

          <div className="nav-right">
            {isDesktop && <button className="btn-login">Member Login</button>}
            <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span className="material-symbols-outlined">{isMenuOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="mobile-menu">
            <Link to="/" className={activePage === 'home' ? 'active' : ''}>Home</Link>
            <Link to="/profil" className={activePage === 'profil' ? 'active' : ''}>Profil</Link>
            
            <div style={{ display: 'flex', flexDirection: 'column', paddingLeft: '12px', borderLeft: '2px solid var(--outline)', gap: '10px' }}>
              <Link to="/program" style={{ fontWeight: '700', color: 'var(--primary)' }}>Program</Link>
              <Link to="/program/pelatihan" style={{ fontSize: '14px', paddingLeft: '10px' }}>• Pelatihan & Sertifikasi</Link>
              <Link to="/program/seminar" style={{ fontSize: '14px', paddingLeft: '10px' }}>• Seminar & Workshop</Link>
            </div>

            <Link to="/kalender" className={activePage === 'kalender' ? 'active' : ''}>Kalender</Link>
            <Link to="/berita" className={activePage === 'berita' ? 'active' : ''}>Berita</Link>
            <Link to="/contact" className={activePage === 'contact' ? 'active' : ''}>Contact</Link>
            {!isDesktop && <button className="btn-login" style={{ marginTop: '8px' }}>Member Login</button>}
          </div>
        )}
      </nav>
    </>
  );
};

export default Navbar;
