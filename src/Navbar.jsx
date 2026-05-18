import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar = ({ activePage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth > 768);
      if (window.innerWidth > 768) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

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
          padding: 8px; /* For better touch target */
          min-width: 44px;
          min-height: 44px;
          align-items: center;
          justify-content: center;
        }

        .mobile-menu-overlay {
          position: fixed;
          top: 72px;
          left: 0;
          width: 100%;
          height: calc(100vh - 72px);
          background: rgba(0, 0, 0, 0.4);
          z-index: 998;
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s ease;
        }

        .mobile-menu-overlay.open {
          opacity: 1;
          pointer-events: auto;
        }

        .mobile-menu {
          position: fixed;
          top: 72px;
          left: -100%;
          width: 80%;
          max-width: 320px;
          height: calc(100vh - 72px);
          background: white;
          padding: 24px 32px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          border-right: 1px solid var(--outline);
          z-index: 999;
          transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          overflow-y: auto;
          box-shadow: 4px 0 15px rgba(0,0,0,0.05);
        }

        .mobile-menu.open {
          left: 0;
        }

        .mobile-menu a {
          text-decoration: none;
          color: #444;
          font-size: 16px;
          font-weight: 500;
          padding: 12px 16px;
          border-radius: 8px;
          transition: background 0.2s;
          display: block;
        }
        
        .mobile-menu a:hover {
          background: var(--surface-container-low);
        }
        
        .mobile-menu a.active {
          color: var(--primary);
          background: var(--surface-container-low);
          font-weight: 700;
        }

        @media (min-width: 768px) {
          .nav-links { display: flex; }
        }
        @media (max-width: 768px) {
          .menu-toggle { display: flex; }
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
            <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              <span className="material-symbols-outlined">{isOpen ? 'close' : 'menu'}</span>
            </button>
          </div>
        </div>

        <div className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`} onClick={() => setIsOpen(false)}></div>
        
        <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setIsOpen(false)} className={activePage === 'home' ? 'active' : ''}>Home</Link>
          <Link to="/profil" onClick={() => setIsOpen(false)} className={activePage === 'profil' ? 'active' : ''}>Profil</Link>
          
          <div style={{ display: 'flex', flexDirection: 'column', margin: '4px 0', background: '#f9fafb', borderRadius: '8px', padding: '8px 0' }}>
            <Link to="/program" onClick={() => setIsOpen(false)} style={{ fontWeight: '700', color: 'var(--primary)', padding: '12px 16px' }}>Program</Link>
            <Link to="/program/pelatihan" onClick={() => setIsOpen(false)} style={{ fontSize: '15px', paddingLeft: '32px' }}>• Pelatihan & Sertifikasi</Link>
            <Link to="/program/seminar" onClick={() => setIsOpen(false)} style={{ fontSize: '15px', paddingLeft: '32px' }}>• Seminar & Workshop</Link>
          </div>

          <Link to="/kalender" onClick={() => setIsOpen(false)} className={activePage === 'kalender' ? 'active' : ''}>Kalender</Link>
          <Link to="/berita" onClick={() => setIsOpen(false)} className={activePage === 'berita' ? 'active' : ''}>Berita</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className={activePage === 'contact' ? 'active' : ''}>Contact</Link>
          {!isDesktop && <button className="btn-login" style={{ marginTop: '16px', width: '100%', padding: '12px', justifyContent: 'center' }}>Member Login</button>}
        </div>
      </nav>
    </>
  );
};

export default Navbar;
