import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const Kalender = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&display=swap');

        :root {
          /* Vars needed for navbar */
          --surface-container-low: #f0f3ff;
          --outline: rgba(117, 119, 126, 0.15);
          --container-max: 1280px;

          --primary: #0A192F;
          --secondary: #D97706;
          --bg: #F8FAFC;
          --surface: #FFFFFF;
          --text-main: #0F172A;
          --text-muted: #64748B;
          --border: #E2E8F0;
          --container: 1040px;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        body {
          background-color: var(--bg);
          font-family: 'Inter', sans-serif;
          color: var(--text-main);
          line-height: 1.5;
        }

        /* ── Navbar ── */


        .page-container {
          max-width: var(--container);
          margin: 0 auto;
          padding: 40px 20px;
        }

        .breadcrumb {
          font-size: 14px;
          color: var(--text-muted);
          margin-bottom: 30px;
        }

        .page-header h1 {
          font-size: 36px;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 12px;
          letter-spacing: -0.02em;
        }

        .page-header p {
          font-size: 16px;
          color: var(--text-muted);
          max-width: 600px;
          line-height: 1.6;
          margin-bottom: 48px;
        }

        .layout-grid {
          display: grid;
          grid-template-columns: 280px 1fr;
          gap: 40px;
        }

        /* SIDEBAR: Calendar */
        .sidebar-calendar {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          padding: 24px;
          margin-bottom: 24px;
        }

        .calendar-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-weight: 600;
          margin-bottom: 20px;
          font-size: 15px;
        }

        .calendar-header button {
          background: none;
          border: none;
          cursor: pointer;
          color: var(--text-muted);
        }

        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          text-align: center;
          gap: 12px 0;
        }

        .calendar-day-name {
          font-size: 11px;
          font-weight: 700;
          color: var(--text-muted);
          margin-bottom: 4px;
        }

        .calendar-date {
          font-size: 13px;
          font-weight: 500;
          color: var(--text-main);
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto;
          border-radius: 4px;
          cursor: pointer;
          position: relative;
        }
        .calendar-date.active {
          background: var(--primary);
          color: white;
        }
        .calendar-date.muted {
          color: #CBD5E1;
        }
        .calendar-date.has-event::after {
          content: '';
          position: absolute;
          bottom: 2px;
          width: 4px;
          height: 4px;
          background: var(--secondary);
          border-radius: 50%;
        }

        /* SIDEBAR: Filters */
        .sidebar-filters {
          background: #1B2743; /* Specific dark blue from image */
          border-radius: 8px;
          padding: 24px;
          color: white;
        }

        .filter-title {
          font-size: 16px;
          font-weight: 600;
          margin-bottom: 20px;
        }

        .filter-option {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          font-size: 14px;
          color: #E2E8F0;
          cursor: pointer;
        }
        .filter-option input {
          accent-color: var(--secondary);
          width: 16px;
          height: 16px;
          border-radius: 4px;
        }

        /* MAIN: Events Header */
        .events-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
        }
        .events-header h2 {
          font-size: 20px;
          font-weight: 600;
          color: var(--primary);
        }
        .view-toggles {
          display: flex;
          gap: 8px;
        }
        .view-toggle {
          background: var(--surface);
          border: 1px solid var(--border);
          padding: 6px 12px;
          font-size: 13px;
          border-radius: 4px;
          cursor: pointer;
          color: var(--text-muted);
          font-weight: 500;
        }
        .view-toggle.active {
          background: #E0E7FF;
          color: var(--primary);
          border-color: #E0E7FF;
        }

        /* MAIN: Event Card */
        .event-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 8px;
          display: flex;
          padding: 24px;
          margin-bottom: 16px;
          align-items: center;
          gap: 24px;
        }
        .event-date-box {
          background: #F1F5F9;
          border-radius: 4px;
          padding: 16px 12px;
          text-align: center;
          min-width: 72px;
          flex-shrink: 0;
          border-top: 3px solid transparent;
        }
        .event-date-num {
          font-size: 24px;
          font-weight: 700;
          line-height: 1;
          color: var(--primary);
        }
        .event-date-month {
          font-size: 12px;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          margin-top: 6px;
          letter-spacing: 0.05em;
        }
        .event-details {
          flex-grow: 1;
        }
        .event-category {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          color: #9CA3AF;
          text-transform: uppercase;
          display: flex;
          align-items: center;
          gap: 6px;
          margin-bottom: 8px;
        }
        .event-category.gold { color: #B45309; }
        .event-category.red { color: #DC2626; }

        .event-category .dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
        }
        .event-category.gold .dot { background: #B45309; }
        .event-category.red .dot { background: #DC2626; }

        .event-title {
          font-size: 16px;
          font-weight: 600;
          color: var(--primary);
          margin-bottom: 12px;
          line-height: 1.5;
        }
        .event-meta {
          display: flex;
          gap: 20px;
          font-size: 13px;
          color: var(--text-muted);
          align-items: center;
        }
        .event-meta span {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .event-meta .material-symbols-outlined {
          font-size: 16px;
          color: #94A3B8;
        }
        .event-meta .warning {
          color: #DC2626;
          font-weight: 600;
        }
        .event-meta .warning .material-symbols-outlined {
          color: #DC2626;
        }
        .event-action {
          flex-shrink: 0;
        }
        .btn-primary {
          background: var(--primary);
          color: white;
          border: none;
          padding: 10px 24px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-disabled {
          background: #E2E8F0;
          color: #64748B;
          border: none;
          padding: 10px 24px;
          border-radius: 4px;
          font-size: 13px;
          font-weight: 600;
        }

        /* BANNER */
        .promo-banner {
          background-image: linear-gradient(rgba(10, 25, 47, 0.7), rgba(10, 25, 47, 0.8)), url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&q=80&w=1000');
          background-size: cover;
          background-position: center;
          border-radius: 8px;
          padding: 40px;
          color: white;
          margin-top: 24px;
        }
        .banner-tag {
          background: rgba(217, 119, 6, 0.2);
          color: #FCD34D;
          border: 1px solid rgba(217, 119, 6, 0.4);
          padding: 4px 10px;
          font-size: 10px;
          font-weight: 700;
          text-transform: uppercase;
          border-radius: 4px;
          display: inline-block;
          margin-bottom: 16px;
          letter-spacing: 0.05em;
        }
        .banner-title {
          font-size: 24px;
          font-weight: 700;
          margin-bottom: 16px;
          line-height: 1.3;
        }
        .banner-desc {
          font-size: 14px;
          color: #CBD5E1;
          margin-bottom: 24px;
          line-height: 1.6;
          max-width: 500px;
        }
        .banner-link {
          color: #FCD34D;
          font-size: 14px;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        .banner-link .material-symbols-outlined {
          font-size: 18px;
        }

        /* COLLABORATION BLOCK */
        .collab-block {
          background: #E4EDFF; /* Light blue */
          border-radius: 12px;
          padding: 56px 20px;
          text-align: center;
          margin-top: 80px;
        }
        .collab-title {
          font-size: 24px;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 16px;
        }
        .collab-desc {
          font-size: 15px;
          color: #475569;
          max-width: 600px;
          margin: 0 auto 32px;
          line-height: 1.6;
        }
        .collab-buttons {
          display: flex;
          justify-content: center;
          gap: 16px;
        }
        .btn-collab-primary {
          background: var(--primary);
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 4px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }
        .btn-collab-secondary {
          background: transparent;
          color: var(--primary);
          border: 1px solid #94A3B8;
          padding: 12px 24px;
          border-radius: 4px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
        }

        /* FOOTER BOTTOM */
        .footer-bottom {
          background: var(--surface);
          border-top: 1px solid var(--border);
          padding: 60px 20px 24px;
          margin-top: 60px;
        }
        .footer-grid {
          max-width: var(--container);
          margin: 0 auto 40px;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 40px;
        }
        .footer-logo {
          font-size: 20px;
          font-weight: 800;
          color: var(--primary);
          display: flex;
          align-items: center;
          margin-bottom: 16px;
          gap: 8px;
        }
        .footer-col-1 p {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
          max-width: 320px;
        }
        .footer-col h4 {
          font-size: 14px;
          font-weight: 700;
          color: var(--primary);
          margin-bottom: 20px;
        }
        .footer-col a, .footer-col span {
          display: block;
          text-decoration: none;
          color: var(--text-muted);
          font-size: 13px;
          margin-bottom: 12px;
        }
        .footer-col a:hover {
          color: var(--primary);
        }
        .social-links {
          display: flex;
          gap: 16px;
          margin-top: 20px;
        }
        .social-links a {
          color: var(--text-muted);
        }
        .social-links a:hover {
          color: var(--primary);
        }
        .footer-bottom-bar {
          max-width: var(--container);
          margin: 0 auto;
          border-top: 1px solid var(--border);
          padding-top: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 12px;
          color: var(--text-muted);
        }
        .footer-bottom-links {
          display: flex;
          gap: 20px;
        }
        .footer-bottom-links a {
          text-decoration: none;
          color: var(--text-muted);
        }

        /* Responsive adjustments */
        @media (min-width: 768px) {
          .nav-links { display: flex; }
          .menu-toggle { display: none !important; }
        }
        @media (max-width: 768px) {
          .layout-grid { grid-template-columns: 1fr; }
          .event-card { flex-direction: column; align-items: flex-start; gap: 16px; padding: 20px; }
          .event-action { width: 100%; }
          .event-action button { width: 100%; }
          .collab-buttons { flex-direction: column; width: 100%; }
          .footer-grid { grid-template-columns: 1fr; gap: 32px; }
          .footer-bottom-bar { flex-direction: column; gap: 16px; text-align: center; }
          .event-meta { flex-direction: column; align-items: flex-start; gap: 8px; }
        }
        @media (max-width: 480px) {
          .calendar-date { width: 44px; height: 44px; font-size: 15px; }
          .calendar-grid { gap: 8px 0; }
          .sidebar-calendar { padding: 16px; }
          .page-header h1 { font-size: 28px; }
        }
      `}</style>
      <Navbar activePage="kalender" />

      <div className="page-container">
        <div className="breadcrumb">
          Beranda / Kalender Kegiatan
        </div>

        <div className="page-header">
          <h1>Kalender Kegiatan</h1>
          <p>Akses jadwal lengkap sertifikasi, webinar hukum, dan workshop profesional untuk seluruh Praktisi Likuidator Indonesia.</p>
        </div>

        <div className="layout-grid">
          {/* Sidebar */}
          <div className="sidebar">
            <div className="sidebar-calendar">
              <div className="calendar-header">
                <button><span className="material-symbols-outlined">chevron_left</span></button>
                <span>Oktober 2023</span>
                <button><span className="material-symbols-outlined">chevron_right</span></button>
              </div>
              <div className="calendar-grid">
                <div className="calendar-day-name">MIN</div>
                <div className="calendar-day-name">SEN</div>
                <div className="calendar-day-name">SEL</div>
                <div className="calendar-day-name">RAB</div>
                <div className="calendar-day-name">KAM</div>
                <div className="calendar-day-name">JUM</div>
                <div className="calendar-day-name">SAB</div>
                
                <div className="calendar-date muted">27</div>
                <div className="calendar-date muted">28</div>
                <div className="calendar-date muted">29</div>
                <div className="calendar-date muted">30</div>
                <div className="calendar-date">1</div>
                <div className="calendar-date">2</div>
                <div className="calendar-date">3</div>
                
                <div className="calendar-date">4</div>
                <div className="calendar-date active">5</div>
                <div className="calendar-date">6</div>
                <div className="calendar-date">7</div>
                <div className="calendar-date has-event">8</div>
                <div className="calendar-date">9</div>
                <div className="calendar-date has-event">10</div>
                
                <div className="calendar-date">11</div>
                <div className="calendar-date">12</div>
                <div className="calendar-date">13</div>
                <div className="calendar-date">14</div>
                <div className="calendar-date">15</div>
                <div className="calendar-date">16</div>
                <div className="calendar-date">17</div>
                
                <div className="calendar-date">18</div>
                <div className="calendar-date has-event">19</div>
                <div className="calendar-date">20</div>
                <div className="calendar-date">21</div>
                <div className="calendar-date">22</div>
                <div className="calendar-date">23</div>
                <div className="calendar-date">24</div>
                
                <div className="calendar-date has-event">25</div>
                <div className="calendar-date">26</div>
                <div className="calendar-date">27</div>
                <div className="calendar-date">28</div>
                <div className="calendar-date">29</div>
                <div className="calendar-date">30</div>
                <div className="calendar-date">31</div>
              </div>
            </div>

            <div className="sidebar-filters">
              <div className="filter-title">Filter Kategori</div>
              <label className="filter-option">
                <input type="checkbox" defaultChecked />
                Semua Acara
              </label>
              <label className="filter-option">
                <input type="checkbox" />
                Sertifikasi Likuidator
              </label>
              <label className="filter-option">
                <input type="checkbox" />
                Webinar Hukum & Bisnis
              </label>
              <label className="filter-option">
                <input type="checkbox" />
                Workshop Praktikal
              </label>
              <label className="filter-option">
                <input type="checkbox" />
                Rapat Anggota (RAT)
              </label>
            </div>
          </div>

          {/* Main Content */}
          <div className="main-content">
            <div className="events-header">
              <h2>Kegiatan Mendatang</h2>
              <div className="view-toggles">
                <button className="view-toggle active">List View</button>
                <button className="view-toggle">Calendar View</button>
              </div>
            </div>

            {/* Event 1 */}
            <div className="event-card">
              <div className="event-date-box" style={{borderTopColor: '#B45309'}}>
                <div className="event-date-num">12</div>
                <div className="event-date-month">OKT</div>
              </div>
              <div className="event-details">
                <div className="event-category gold">
                  <span className="dot"></span>
                  SERTIFIKASI PROFESIONAL
                </div>
                <div className="event-title">Program Pendidikan Profesi Likuidator Indonesia - Angkatan XXV</div>
                <div className="event-meta">
                  <span><span className="material-symbols-outlined">schedule</span> 08:00 - 17:00 WIB</span>
                  <span><span className="material-symbols-outlined">location_on</span> Hotel Ritz-Carlton, Jakarta</span>
                </div>
              </div>
              <div className="event-action">
                <button className="btn-primary">Daftar Sekarang</button>
              </div>
            </div>

            {/* Event 2 */}
            <div className="event-card">
              <div className="event-date-box" style={{borderTopColor: '#93C5FD'}}>
                <div className="event-date-num">19</div>
                <div className="event-date-month">OKT</div>
              </div>
              <div className="event-details">
                <div className="event-category" style={{color: '#64748B'}}>
                  <span className="dot" style={{background: '#64748B'}}></span>
                  WEBINAR HUKUM
                </div>
                <div className="event-title">Analisis Yuridis: Implementasi UU Cipta Kerja terhadap Proses Likuidasi PT</div>
                <div className="event-meta">
                  <span><span className="material-symbols-outlined">videocam</span> Zoom Meeting (Online)</span>
                  <span><span className="material-symbols-outlined">person_outline</span> Dr. Hendra Wijaya, S.H., M.H.</span>
                </div>
              </div>
              <div className="event-action">
                <button className="btn-primary">Daftar Sekarang</button>
              </div>
            </div>

            {/* Event 3 */}
            <div className="event-card">
              <div className="event-date-box" style={{borderTopColor: '#DC2626'}}>
                <div className="event-date-num">25</div>
                <div className="event-date-month">OKT</div>
              </div>
              <div className="event-details">
                <div className="event-category red">
                  <span className="dot"></span>
                  WORKSHOP KHUSUS
                </div>
                <div className="event-title">Penyusunan Laporan Akhir Likuidasi: Best Practice & Mitigasi Risiko Gugatan</div>
                <div className="event-meta">
                  <span className="warning"><span className="material-symbols-outlined">warning</span> Kuota Penuh</span>
                  <span><span className="material-symbols-outlined">location_on</span> PPLI Center, Jakarta</span>
                </div>
              </div>
              <div className="event-action">
                <button className="btn-disabled">Tutup</button>
              </div>
            </div>

            {/* Banner */}
            <div className="promo-banner">
              <div className="banner-tag">HIGHLIGHT ACARA UTAMA</div>
              <div className="banner-title">Konferensi Tahunan PPLI 2023:<br/>Tantangan Likuidasi Era Digital</div>
              <div className="banner-desc">Bergabunglah dengan ratusan profesional hukum dan bisnis dalam ajang tahunan terbesar bagi praktisi likuidator di Indonesia.</div>
              <a href="#" className="banner-link">Lihat Detail Konferensi <span className="material-symbols-outlined" style={{fontSize:'18px'}}>arrow_forward</span></a>
            </div>

          </div>
        </div>

        {/* Collab Block */}
        <div className="collab-block">
          <div className="collab-title">Ingin Menyelenggarakan Kerjasama Kegiatan?</div>
          <div className="collab-desc">
            PPLI membuka peluang kerjasama untuk webinar, workshop, atau seminar yang berkaitan dengan dunia likuidasi, hukum perusahaan, dan restrukturisasi bisnis.
          </div>
          <div className="collab-buttons">
            <button className="btn-collab-primary">Ajukan Proposal Kerjasama</button>
            <button className="btn-collab-secondary">Hubungi Sekretariat</button>
          </div>
        </div>

      </div>

      {/* Footer */}
      <footer className="footer-bottom">
        <div className="footer-grid">
          <div className="footer-col-1">
            <div className="footer-logo">
              <span className="material-symbols-outlined" style={{fontSize: '28px'}}>business_center</span>
              PPLI
            </div>
            <p>Persatuan Praktisi Likuidator Indonesia adalah wadah tunggal bagi para profesional likuidator untuk mengembangkan kompetensi dan integritas hukum di Indonesia.</p>
          </div>
          <div className="footer-col">
            <h4>Navigasi</h4>
            <a href="#">Tentang Kami</a>
            <a href="#">Kegiatan</a>
            <a href="#">Berita</a>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <a href="#">Kode Etik</a>
            <a href="#">AD/ART</a>
            <a href="#">Kebijakan Privasi</a>
          </div>
          <div className="footer-col">
            <h4>Kontak</h4>
            <span>info@ppli.or.id</span>
            <span>+62 21 555 1234</span>
            <div className="social-links">
              <a href="#"><span className="material-symbols-outlined" style={{fontSize:'20px'}}>share</span></a>
              <a href="#"><span className="material-symbols-outlined" style={{fontSize:'20px'}}>mail</span></a>
            </div>
          </div>
        </div>
        <div className="footer-bottom-bar">
          <div>© 2023 Perkumpulan Praktisi Likuidator Indonesia (PPLI). All Rights Reserved.</div>
          <div className="footer-bottom-links">
            <a href="#">Professional Excellence</a>
            <a href="#">Legal Integrity</a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Kalender;