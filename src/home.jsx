import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import HeroBg from './assets/image/home-image2.png';
import GavelImg from './assets/image/gavel-law.png';
import SeminarImg from './assets/image/seminar-news.png';
import DocumentImg from './assets/image/document-pen.png';
import HandshakeImg from './assets/image/handshake-partnership.png';

const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:ital,wght@1,600;1,700&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&display=swap');

        :root {
          --primary-dark: #121824;
          --primary-dark-alt: #1A2131;
          --gold: #C28D24;
          --gold-hover: #D8A235;
          --bg-light: #F8F9FA;
          --text-dark: #111827;
          --text-muted: #6B7280;
          --text-light: #E5E7EB;
          --text-light-muted: #9CA3AF;
          --container: 1100px;
          
          /* Variables for Profil Navbar */
          --primary: #031632;
          --secondary: #775a19;
          --surface-container-low: #f0f3ff;
          --outline: rgba(117, 119, 126, 0.15);
          --container-max: 1280px;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          font-family: 'Inter', sans-serif;
          color: var(--text-dark);
          line-height: 1.6;
          background: #FFFFFF;
        }







        /* --- Dropdown Program --- */
        .nav-item-dropdown {
          position: relative;
          display: flex;
          align-items: center;
          gap: 4px;
          padding-bottom: 4px;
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

        .btn-search {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--primary);
          display: flex;
          align-items: center;
          padding: 6px;
          border-radius: 50%;
          transition: background 0.2s;
        }
        .btn-search:hover { background: var(--surface-container-low); }

        .btn-login {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 18px;
          border: none;
          border-radius: 4px;
          font-size: 13px;
          color: white;
          background: var(--primary);
          cursor: pointer;
          font-family: 'Inter', sans-serif;
          font-weight: 600;
          transition: background 0.2s;
        }
        .btn-login:hover { background: #052a5e; }

        .menu-toggle {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--primary);
          display: flex;
          align-items: center;
        }

        .mobile-menu {
          background: white;
          padding: 20px 24px;
          border-bottom: 1px solid var(--outline);
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .mobile-menu a {
          text-decoration: none;
          color: var(--text-muted);
          font-size: 15px;
          font-weight: 500;
        }

        .mobile-menu a.active { color: var(--primary); font-weight: 700; }

        /* --- HERO SECTION --- */
        .hero-section {
          background-color: var(--primary-dark);
          position: relative;
          padding: 0;
          color: white;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          overflow: hidden;
        }

        /* Banner tanggal di atas */
        .hero-date-banner {
          background: var(--primary-dark);
          border-bottom: 1px solid rgba(255,255,255,0.1);
          text-align: center;
          padding: 10px 24px;
          font-size: 18px;
          font-weight: 800;
          letter-spacing: 2px;
          color: white;
          position: relative;
          z-index: 2;
        }
        .hero-date-banner span.gold { color: var(--gold); }

        /* Ticker / running text */
        .hero-ticker {
          background: rgba(194,141,36,0.15);
          border-top: 1px solid rgba(194,141,36,0.3);
          border-bottom: 1px solid rgba(194,141,36,0.3);
          padding: 6px 0;
          overflow: hidden;
          position: relative;
          z-index: 2;
        }
        .ticker-text {
          display: inline-block;
          white-space: nowrap;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.15em;
          color: var(--gold);
          text-transform: uppercase;
          animation: ticker 18s linear infinite;
          padding-left: 100%;
        }
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-100%); }
        }

        .hero-bg-texture {
          position: absolute;
          top: 0; right: 0; bottom: 0; left: 0;
          opacity: 0.55;
          background-image: url(${HeroBg});
          background-size: cover;
          background-repeat: no-repeat;
          background-position: center top;
          z-index: 0;
          filter: saturate(0.6);
        }
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, rgba(3,22,50,0.82) 55%, rgba(3,22,50,0.55) 100%);
          z-index: 1;
        }

        .hero-body {
          position: relative;
          z-index: 2;
          flex: 1;
          display: flex;
          align-items: center;
          padding: 60px 40px;
        }

        .hero-content {
          max-width: 1100px;
          margin: 0 auto;
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 20px;
          text-align: center;
        }

        .hero-left {
          flex: 1;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(194, 141, 36, 0.4);
          padding: 5px 14px;
          border-radius: 200px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.12em;
          color: var(--gold);
          text-transform: uppercase;
          margin-bottom: 20px;
        }
        .hero-tag .dot {
          width: 6px;
          height: 6px;
          background: var(--gold);
          border-radius: 50%;
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }

        .hero-title {
          font-size: 42px;
          font-weight: 800;
          line-height: 1.15;
          margin-bottom: 12px;
          max-width: 600px;
        }
        .hero-title-italic {
          font-family: 'Playfair Display', serif;
          font-style: italic;
          color: var(--gold);
          font-weight: 700;
          font-size: 46px;
          display: block;
          margin-bottom: 20px;
        }

        .hero-desc {
          font-size: 14px;
          color: rgba(255,255,255,0.85);
          max-width: 520px;
          line-height: 1.7;
          margin-bottom: 36px;
          font-weight: 400;
        }

        .hero-actions {
          display: flex;
          gap: 14px;
          justify-content: center;
          margin-top: 400px;
          position: sticky;
          bottom: 100px;
          z-index: 10;
          padding: 0 24px;
        }
        .btn-gold {
          background: var(--gold);
          color: white;
          border: none;
          padding: 18px 40px;
          border-radius: 6px;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: background 0.2s;
          text-decoration: none;
        }
        .btn-gold:hover { background: var(--gold-hover); }
        .btn-dark-outline {
          background: rgba(3,22,50,0.85); /* semi transparent navy */
          color: white;
          border: 1px solid rgba(255,255,255,0.4);
          padding: 18px 40px;
          border-radius: 6px;
          font-size: 18px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
        }
        .btn-dark-outline:hover { background: rgba(3,22,50,1); }

        /* Card Statistik di kanan */
        .hero-stats-card {
          background: rgba(255,255,255,0.97);
          border-radius: 10px;
          padding: 28px 28px;
          min-width: 220px;
          max-width: 240px;
          color: var(--text-dark);
          box-shadow: 0 8px 32px rgba(0,0,0,0.25);
        }
        .stats-card-title {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: var(--text-muted);
          margin-bottom: 20px;
          border-bottom: 2px solid #eee;
          padding-bottom: 12px;
        }
        .stat-item {
          margin-bottom: 18px;
        }
        .stat-item:last-child { margin-bottom: 0; }
        .stat-value {
          font-size: 28px;
          font-weight: 800;
          color: var(--primary);
          line-height: 1;
          margin-bottom: 4px;
        }
        .stat-label {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          text-transform: uppercase;
        }
        .stat-divider {
          height: 1px;
          background: #eee;
          margin: 14px 0;
        }

        .hero-bottom-controls {
          display: none;
        }
        .theme-toggle {
          display: none; 
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }

        .online-class-badge {
          position: absolute;
          top: 40px;
          right: 40px;
          width: 100px;
          height: 100px;
          background: #A13333;
          color: white;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          font-size: 13px;
          z-index: 10;
          text-align: center;
          line-height: 1.2;
          box-shadow: 0 4px 15px rgba(0,0,0,0.3);
          clip-path: polygon(50% 0%, 61% 14%, 80% 6%, 83% 26%, 100% 30%, 91% 50%, 100% 70%, 83% 74%, 80% 94%, 61% 86%, 50% 100%, 39% 86%, 20% 94%, 17% 74%, 0% 70%, 9% 50%, 0% 30%, 17% 26%, 20% 6%, 39% 14%);
          transform: rotate(5deg);
        }
        .online-class-badge span {
          display: block;
        }

        /* --- PILAR SECTION --- */
        .pilar-section {
          padding: 100px 24px;
          background: #FFFFFF;
        }
        .pilar-section-header {
          max-width: var(--container-max);
          margin: 0 auto 60px;
          text-align: left;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 40px;
          flex-wrap: wrap;
        }
        .section-header-left {
          flex: 1;
          min-width: 300px;
        }
        .stats-row {
          display: flex;
          gap: 60px;
          flex-wrap: wrap;
        }
        .stats-item {
          text-align: center;
        }
        .stats-item h3 {
          font-size: 52px;
          font-weight: 800;
          color: #2D3A50;
          line-height: 1;
          margin-bottom: 8px;
        }
        .stats-item p {
          font-size: 14px;
          color: #6B7280;
          font-weight: 500;
        }

        .testimonial-container {
          max-width: var(--container-max);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: #F9FAFB;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.05);
        }
        .testimonial-image-box {
          height: 100%;
          min-height: 400px;
        }
        .testimonial-image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }
        .testimonial-content {
          padding: 80px 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          position: relative;
        }
        .quote-icon-large {
          font-size: 80px;
          color: #E5E7EB;
          line-height: 1;
          margin-bottom: -10px;
          font-family: 'Playfair Display', serif;
          opacity: 0.8;
        }
        .quote-text {
          font-size: 20px;
          color: #4B5563;
          line-height: 1.6;
          margin-bottom: 32px;
          font-weight: 500;
          position: relative;
          z-index: 1;
        }
        .testimonial-author {
          margin-bottom: 40px;
        }
        .testimonial-author h4 {
          font-size: 16px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 4px;
        }
        .testimonial-author p {
          font-size: 14px;
          color: #6B7280;
        }
        .pagination-dots {
          display: flex;
          gap: 12px;
        }
        .dot {
          width: 8px;
          height: 8px;
          background: #D1D5DB;
          border-radius: 50%;
          cursor: pointer;
          transition: background 0.3s;
        }
        .dot.active {
          background: var(--primary);
          transform: scale(1.2);
        }
        .section-tag {
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          color: var(--gold);
          text-transform: uppercase;
          margin-bottom: 8px;
        }
        .section-title {
          font-size: 28px;
          font-weight: 800;
          color: var(--text-dark);
          margin-bottom: 12px;
        }
        .section-desc {
          font-size: 14px;
          color: var(--text-muted);
          max-width: 600px;
          line-height: 1.6;
          margin: 0 auto;
        }
        .section-divider {
          width: 60px;
          height: 3px;
          background: var(--gold);
          margin: 0 auto 60px;
        }

        /* 2x2 grid pilar */
        .pilar-grid {
          max-width: var(--container);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1.6fr 1fr;
          grid-template-rows: auto auto;
          gap: 16px;
        }
        /* Card dengan gambar/warna gelap */
        .pilar-card {
          border-radius: 10px;
          overflow: hidden;
          position: relative;
          min-height: 200px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 28px 24px 24px;
          text-align: left;
        }
        .pilar-card-dark {
          background: linear-gradient(160deg, #1c2a45 0%, #0d1e3a 100%);
          color: white;
          background-size: cover;
          background-position: center;
          position: relative;
        }
        .pilar-card-bg-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
          opacity: 0.45;
        }
        .pilar-card-dark-full {
          background: var(--primary);
          color: white;
        }
        .pilar-card-light {
          background: #f4f6f9;
          color: var(--text-dark);
          border: 1px solid #e8eaf0;
        }
        .pilar-card-img-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(10,20,50,0.85) 40%, rgba(10,20,50,0.2) 100%);
        }
        .pilar-card-body {
          position: relative;
          z-index: 1;
        }
        .pilar-card-icon {
          width: 40px;
          height: 40px;
          border-radius: 8px;
          background: rgba(255,255,255,0.12);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          color: rgba(255,255,255,0.9);
        }
        .pilar-card-icon-light {
          background: #e8ecf5;
          color: var(--primary);
        }
        .pilar-card h3 {
          font-size: 16px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        .pilar-card p {
          font-size: 13px;
          line-height: 1.55;
          opacity: 0.8;
        }
        .pilar-card-cta {
          margin-top: 20px;
        }
        .btn-direktori {
          background: white;
          color: var(--primary);
          border: none;
          padding: 10px 18px;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s;
        }
        .btn-direktori:hover { background: #f0f3ff; }

        /* --- BERITA SECTION --- */
        .berita-section {
          padding: 80px 24px;
          background: #f8f9fa;
        }
        .berita-header {
          max-width: var(--container);
          margin: 0 auto 40px;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
        }
        .berita-header-left h2 {
          font-size: 26px;
          font-weight: 800;
          color: var(--text-dark);
          margin-bottom: 8px;
        }
        .berita-header-left p {
          font-size: 13px;
          color: var(--text-muted);
          max-width: 420px;
          line-height: 1.5;
        }
        .btn-lihat-semua {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          color: var(--primary);
          text-decoration: none;
          white-space: nowrap;
          transition: gap 0.2s;
        }
        .btn-lihat-semua:hover { gap: 10px; }
        .berita-grid {
          max-width: var(--container);
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
        }
        .berita-card {
          background: white;
          border-radius: 10px;
          overflow: hidden;
          box-shadow: 0 2px 12px rgba(0,0,0,0.06);
          transition: transform 0.2s, box-shadow 0.2s;
        }
        .berita-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
        }
        .berita-card-img {
          width: 100%;
          height: 160px;
          object-fit: cover;
          background: #d0d8e8;
          display: block;
        }
        .berita-card-img-placeholder {
          width: 100%;
          height: 160px;
          background: linear-gradient(135deg, #c8d3e8 0%, #a0b0cc 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #6b7fa3;
          overflow: hidden;
        }
        .berita-card-img-placeholder img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .berita-card-body {
          padding: 20px;
        }
        .berita-category {
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--gold);
          margin-bottom: 8px;
        }
        .berita-card-body h3 {
          font-size: 14px;
          font-weight: 700;
          color: var(--text-dark);
          line-height: 1.4;
          margin-bottom: 8px;
        }
        .berita-card-body p {
          font-size: 12px;
          color: var(--text-muted);
          line-height: 1.5;
          margin-bottom: 12px;
        }
        .berita-date {
          font-size: 11px;
          color: var(--text-light-muted);
          font-weight: 500;
        }

        /* --- PENDAFTARAN SECTION --- */
        .pendaftaran-section {
          background: var(--primary-dark-alt);
          padding: 60px 24px;
        }
        .pendaftaran-container {
          max-width: var(--container);
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 32px;
        }
        .pendaftaran-left .tag {
          font-size: 11px;
          font-weight: 700;
          color: var(--gold);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 12px;
          display: block;
        }
        .pendaftaran-left h2 {
          font-size: 28px;
          font-weight: 800;
          color: white;
          margin-bottom: 16px;
        }
        .pendaftaran-meta {
          display: flex;
          gap: 24px;
          color: var(--text-light-muted);
          font-size: 14px;
        }
        .pendaftaran-meta span {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .pendaftaran-meta .material-symbols-outlined {
          font-size: 18px;
          color: var(--gold);
        }
        
        .pendaftaran-right {
          display: flex;
          align-items: center;
          gap: 32px;
        }
        .price-info {
          text-align: right;
        }
        .price-label {
          font-size: 10px;
          font-weight: 700;
          color: var(--text-light-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .price-value {
          font-size: 24px;
          font-weight: 800;
          color: var(--gold);
        }

        /* --- FOOTER --- */
        .footer-home {
          background: var(--primary);
          padding: 60px 24px 24px;
        }
        .footer-home-container {
          max-width: var(--container);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 60px;
          margin-bottom: 48px;
        }
        .footer-logo-brand {
          font-size: 22px;
          font-weight: 800;
          font-family: 'Manrope', sans-serif;
          color: white;
          letter-spacing: 1px;
          margin-bottom: 16px;
        }
        .footer-desc {
          font-size: 13px;
          color: rgba(255,255,255,0.6);
          line-height: 1.65;
          max-width: 300px;
        }
        .footer-col h4 {
          font-size: 13px;
          font-weight: 700;
          color: rgba(255,255,255,0.5);
          margin-bottom: 20px;
          text-transform: uppercase;
          letter-spacing: 0.08em;
        }
        .footer-links-list {
          list-style: none;
        }
        .footer-links-list li {
          margin-bottom: 12px;
        }
        .footer-links-list a {
          text-decoration: none;
          color: rgba(255,255,255,0.75);
          font-size: 13px;
          transition: color 0.2s;
        }
        .footer-links-list a:hover { color: var(--gold); }
        .footer-address {
          font-size: 13px;
          color: rgba(255,255,255,0.7);
          line-height: 1.6;
          margin-bottom: 12px;
        }
        .footer-email {
          font-size: 13px;
          font-weight: 600;
          color: var(--gold);
          text-decoration: none;
        }
        .footer-email:hover { text-decoration: underline; }
        .footer-bottom {
          max-width: var(--container);
          margin: 0 auto;
          padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,0.1);
          text-align: center;
          font-size: 12px;
          color: rgba(255,255,255,0.4);
        }

        /* Responsive */

        @media (max-width: 1024px) {
          .pilar-grid { grid-template-columns: 1fr 1fr; }
          .berita-grid { grid-template-columns: repeat(2, 1fr); }
          .footer-home-container { grid-template-columns: 1fr 1fr; }
          .hero-title { font-size: 34px; }
          .hero-title-italic { font-size: 38px; }
          .hero-stats-card { min-width: 180px; }
        }
        @media (max-width: 768px) {
          .hero-section { min-height: auto; }
          .hero-body { padding: 4vw 5vw 15vw; }
          .hero-content { flex-direction: column; align-items: flex-start; }
          .hero-title { font-size: 28px; }
          .hero-title-italic { font-size: 32px; }
          .hero-actions { 
            flex-direction: column; 
            align-items: center;
            margin-top: 250px; 
            bottom: 40px;
            gap: 12px;
          }
          .hero-stats-card { max-width: 100%; min-width: unset; width: 100%; }
          .pilar-section-header { flex-direction: column; align-items: flex-start; gap: 24px; }
          .stats-row { gap: 24px; flex-direction: column; width: 100%; }
          .stats-item h3 { font-size: 38px; }
          .testimonial-container { grid-template-columns: 1fr; }
          .testimonial-content { padding: 8vw 5vw; }
          .quote-text { font-size: 17px; }
          .berita-grid { grid-template-columns: 1fr; }
          .pendaftaran-container { flex-direction: column; align-items: flex-start; }
          .pendaftaran-meta { flex-direction: column; gap: 12px; }
          .pendaftaran-right { flex-direction: column; align-items: flex-start; gap: 16px; width: 100%; }
          .footer-home-container { grid-template-columns: 1fr; gap: 32px; }
          .pilar-grid { grid-template-columns: 1fr; }
          .section-title { font-size: 32px !important; }
        }
        @media (max-width: 480px) {
          .hero-title { font-size: 24px; }
          .hero-title-italic { font-size: 28px; }
          .hero-actions { margin-top: 180px; bottom: 24px; }
          .btn-gold, .btn-dark-outline { 
            width: 100%; 
            max-width: 320px; 
            text-align: center; 
            padding: 14px 20px; 
            justify-content: center; 
          }
          .pilar-section, .berita-section, .pendaftaran-section { padding: 10vw 5vw; }
          .footer-home { padding: 10vw 5vw 5vw; }
          .stats-item h3 { font-size: 32px; }
          .section-title { font-size: 28px !important; }
        }
      `}</style>

      <Navbar activePage="home" />

      {/* HERO SECTION */}
      <section className="hero-section">
        {/* Background image + overlay */}
        <div className="hero-bg-texture"></div>
        <div className="hero-overlay"></div>

        {/* Tombol Sticky */}
        <div className="hero-actions">
          <Link to="#" className="btn-gold">Join Member</Link>
          <Link to="/program" className="btn-dark-outline">Program Sertifikasi</Link>
        </div>

        {/* Body hero: kiri teks, kanan card statistik */}
        <div className="hero-body">
          <div className="hero-content">
            {/* Kiri: teks utama */}
            <div className="hero-left">
              {/* Teks utama bisa ditambahkan di sini jika ada */}
            </div>
          </div>
        </div>

        <div className="hero-bottom-controls"></div>
        <div className="theme-toggle"></div>
      </section>

      {/* PILAR SECTION */}
      <section className="pilar-section">
        <div className="pilar-section-header">
          <div className="section-header-left">
            <div className="section-tag">PPLI INSTITUTE</div>
            <h2 className="section-title" style={{fontSize: '42px', maxWidth: '350px'}}>Kami Bangga Memiliki</h2>
          </div>
          <div className="stats-row">
            <div className="stats-item">
              <h3>3000+</h3>
              <p>Anggota</p>
            </div>
            <div className="stats-item">
              <h3>171+</h3>
              <p>Pengurus Inti</p>
            </div>
            <div className="stats-item">
              <h3>300+</h3>
              <p>Cabang</p>
            </div>
          </div>
        </div>

        <div className="testimonial-container">
          <div className="testimonial-image-box">
            <img src={SeminarImg} alt="Testimonial" />
          </div>
          <div className="testimonial-content">
            <div className="quote-icon-large">“</div>
            <p className="quote-text">
              “Himpunan Pengusaha Muda Indonesia memberi banyak peluang bisnis dan networking, 
              sangat bermanfaat bagi pengusaha muda.”
            </p>
            <div className="testimonial-author">
              <h4>Andi Pratama</h4>
              <p>CEO PT Cipta Kreatif Indonesia</p>
            </div>
            <div className="pagination-dots">
              <span className="dot active"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </div>
        </div>
      </section>

      {/* BERITA SECTION */}
      <section className="berita-section">
        <div className="berita-header">
          <div className="berita-header-left">
            <h2>Berita &amp; Publikasi Terkini</h2>
            <p>Informasi terbaru seputar regulasi, kegiatan organisasi, dan perkembangan industri likuidasi di Indonesia.</p>
          </div>
          <Link to="/berita" className="btn-lihat-semua">
            Lihat Semua Berita
            <span className="material-symbols-outlined" style={{fontSize:'18px'}}>arrow_forward</span>
          </Link>
        </div>
        <div className="berita-grid">
          <div className="berita-card">
            <div className="berita-card-img-placeholder">
              <img src={SeminarImg} alt="Seminar Nasional" />
            </div>
            <div className="berita-card-body">
              <div className="berita-category">Kegiatan Organisasi</div>
              <h3>Seminar Nasional: Strategi Penyelesaian Aset Dalam Prosas...</h3>
              <p>Himpunan mempelajari standar tantangan hukum dan praktik terbaik dalam mengelola aset...</p>
              <div className="berita-date">05 Agustus 2024</div>
            </div>
          </div>
          <div className="berita-card">
            <div className="berita-card-img-placeholder">
              <img src={DocumentImg} alt="Pembaruan Pedoman" />
            </div>
            <div className="berita-card-body">
              <div className="berita-category">Regulasi</div>
              <h3>Pembaruan Pedoman Standar Operasional Profesi Likuidator...</h3>
              <p>Dalam Konvensi PPLI yang baru-baru ini, membahas pembaruan pedoman SOP guna mempersiap...</p>
              <div className="berita-date">05 Agustus 2024</div>
            </div>
          </div>
          <div className="berita-card">
            <div className="berita-card-img-placeholder">
              <img src={HandshakeImg} alt="Penandatanganan MOU" />
            </div>
            <div className="berita-card-body">
              <div className="berita-category">Kemitraan</div>
              <h3>Penandatanganan Nota Kesepahaman dengan Mahkama...</h3>
              <p>Sinergi strategis untuk memperkuat ikatan peradilan raya dan memastikan kapabilitas...</p>
              <div className="berita-date">05 Agustus 2024</div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer-home">
        <div className="footer-home-container">
          <div className="footer-col">
            <div className="footer-logo-brand">PPLI</div>
            <p className="footer-desc">
              Perkumpulan Profesi Likuidator Indonesia adalah wadah organisasi profesi likuidator yang berkomitmen pada tata kelola profesi di Indonesia.
            </p>
          </div>
          <div className="footer-col">
            <h4>Tautan Cepat</h4>
            <ul className="footer-links-list">
              <li><a href="#">Kebijakan Privasi</a></li>
              <li><a href="#">Syarat &amp; Ketentuan</a></li>
              <li><a href="#">Peta Situs</a></li>
              <li><a href="#">Bantuan</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Kontak</h4>
            <div className="footer-address">
              Graha PPLI, Lt. 3<br/>
              Jl. Jend. Sudirman Kav. 26<br/>
              Jakarta Selatan, 12920
            </div>
            <a href="mailto:info@ppli.or.id" className="footer-email">Email: info@ppli.or.id</a>
          </div>
        </div>
        <div className="footer-bottom">
          &copy; 2024 Perkumpulan Profesi Likuidator Indonesia. Seluruh Hak Cipta Dilindungi.
        </div>
      </footer>
    </>
  );
};

export default Home;