import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Pesan Anda telah terkirim. Terima kasih!');
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
  };



  return (
    <div className="contact-page">
      <style>
        {`
          /* ===== CSS RESET & BASE ===== */
          * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
          }

          body {
            font-family: 'Inter', sans-serif;
            background-color: #f9f9ff;
            color: #111c2c;
          }

          .contact-page {
            max-width: 100%;
            overflow-x: hidden;
          }

          /* ===== DESIGN SYSTEM / VARIABLES ===== */
          :root {
            --primary: #031632;
            --on-primary: #ffffff;
            --primary-container: #1a2b48;
            --secondary: #775a19;
            --on-secondary: #ffffff;
            --secondary-container: #fed488;
            --surface: #f9f9ff;
            --surface-dim: #cfdaf1;
            --surface-bright: #f9f9ff;
            --surface-container: #e7eeff;
            --surface-container-low: #f0f3ff;
            --surface-container-lowest: #ffffff;
            --surface-container-high: #dee8ff;
            --surface-container-highest: #d8e3fa;
            --on-surface: #111c2c;
            --on-surface-variant: #44474d;
            --outline: #75777e;
            --outline-variant: #c5c6ce;
            --background: #f9f9ff;
            --on-background: #111c2c;
            --tertiary: #13181a;
            --error: #ba1a1a;
            --shadow-ambient: 0px 4px 20px rgba(26, 43, 72, 0.05);
            --border-radius-sm: 0.125rem;
            --border-radius-md: 0.25rem;
            --border-radius-lg: 0.5rem;
            --border-radius-xl: 0.75rem;
            --container-max: 1280px;
            --gutter: 24px;
            --section-gap: 80px;
          }

          /* ===== TYPOGRAPHY ===== */
          @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700&display=swap');
          @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap');

          .material-symbols-outlined {
            font-family: 'Material Symbols Outlined';
            font-weight: normal;
            font-style: normal;
            font-size: 24px;
            line-height: 1;
            letter-spacing: normal;
            text-transform: none;
            display: inline-block;
            white-space: nowrap;
            word-wrap: normal;
            direction: ltr;
            -webkit-font-smoothing: antialiased;
            -moz-osx-font-smoothing: grayscale;
          }

          h1, h2, h3, .brand {
            font-family: 'Manrope', sans-serif;
          }

          /* ===== LAYOUT UTILITIES ===== */
          .container {
            max-width: var(--container-max);
            margin-left: auto;
            margin-right: auto;
            padding-left: var(--gutter);
            padding-right: var(--gutter);
          }


          /* ===== Main Content ===== */

          /* ===== PAGE HEADER (UPDATED TO CENTER) ===== */
          .page-header {
            padding-top: 64px;
            padding-bottom: 48px;
            text-align: center; /* Meratakan konten ke tengah */
          }

          .page-header h1 {
            font-size: 48px;
            font-weight: 700;
            line-height: 1.2;
            letter-spacing: -0.02em;
            color: var(--primary);
            margin-bottom: 24px;
          }

          .page-header p {
            font-size: 18px;
            line-height: 1.6;
            color: var(--on-surface-variant);
            max-width: 800px;
            margin: 0 auto; /* Menjaga paragraf tetap di tengah */
          }

          /* ===== CONTACT GRID ===== */
          .contact-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: var(--gutter);
            padding-bottom: var(--section-gap);
          }

          @media (min-width: 992px) {
            .contact-grid {
              grid-template-columns: 5fr 7fr;
            }
          }

          .info-card {
            background-color: var(--surface-container-lowest);
            border: 1px solid rgba(117, 119, 126, 0.1);
            border-radius: var(--border-radius-xl);
            padding: 2rem;
            box-shadow: var(--shadow-ambient);
            transition: border-color 0.3s;
            display: flex;
            align-items: flex-start;
            gap: 1.5rem;
          }

          .info-card:hover {
            border-color: rgba(117, 119, 126, 0.2);
          }

          .icon-circle {
            width: 48px;
            height: 48px;
            background-color: var(--surface-container);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            color: var(--primary);
          }

          .info-card h3 {
            font-size: 24px;
            font-weight: 600;
            margin-bottom: 8px;
            color: var(--primary);
          }

          .info-card p {
            color: var(--on-surface-variant);
            line-height: 1.6;
            text-align: left; /* Tetap rata kiri untuk detail alamat */
          }

          .subgrid-card {
            background-color: var(--surface-container-lowest);
            border: 1px solid rgba(117, 119, 126, 0.1);
            border-radius: var(--border-radius-xl);
            padding: 2rem;
            box-shadow: var(--shadow-ambient);
            transition: border-color 0.3s;
            display: flex;
            align-items: center;
            gap: 1.5rem;
          }

          .subgrid-card h4 {
            font-size: 12px;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            font-weight: 700;
            color: var(--secondary);
            margin-bottom: 4px;
          }

          .subgrid-card p {
            font-weight: 700;
            color: var(--on-surface);
          }

          .subgrid-group {
            display: grid;
            grid-template-columns: 1fr;
            gap: var(--gutter);
            margin-top: var(--gutter);
          }

          @media (min-width: 640px) {
            .subgrid-group {
              grid-template-columns: 1fr 1fr;
            }
          }

          .form-card {
            background-color: var(--surface-container-lowest);
            border: 1px solid rgba(117, 119, 126, 0.1);
            border-radius: var(--border-radius-xl);
            padding: 2rem 1.5rem;
            box-shadow: var(--shadow-ambient);
          }

          @media (min-width: 768px) {
            .form-card {
              padding: 2.5rem;
            }
          }

          .form-card h2 {
            font-size: 36px;
            font-weight: 600;
            margin-bottom: 2rem;
            color: var(--primary);
            text-align: left;
          }

          .form-group {
            margin-bottom: 1.5rem;
            text-align: left;
          }

          .form-row {
            display: grid;
            grid-template-columns: 1fr;
            gap: 1.5rem;
            margin-bottom: 0;
          }

          @media (min-width: 768px) {
            .form-row {
              grid-template-columns: 1fr 1fr;
            }
          }

          label {
            display: block;
            font-size: 12px;
            letter-spacing: 0.1em;
            font-weight: 700;
            text-transform: uppercase;
            color: var(--on-surface-variant);
            margin-bottom: 8px;
          }

          input, textarea {
            width: 100%;
            border: 1px solid var(--outline-variant);
            border-radius: var(--border-radius-sm);
            background-color: var(--surface-bright);
            padding: 12px 16px;
            font-family: 'Inter', sans-serif;
            font-size: 16px;
            line-height: 1.6;
            color: var(--on-surface);
            transition: all 0.2s;
          }

          input:focus, textarea:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 1px var(--primary);
          }

          .btn-submit {
            background-color: var(--primary);
            color: var(--on-primary);
            border: none;
            padding: 12px 32px;
            border-radius: var(--border-radius-sm);
            font-weight: 700;
            font-size: 16px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 8px;
            transition: background 0.2s;
          }

          .btn-submit:hover {
            background-color: rgba(3, 22, 50, 0.9);
          }

          .map-section {
            width: 100%;
            padding-bottom: var(--section-gap);
          }

          .map-container {
            width: 100%;
            height: 480px;
            background-color: var(--surface-container);
            border-radius: var(--border-radius-xl);
            overflow: hidden;
            border: 1px solid rgba(117, 119, 126, 0.1);
            box-shadow: var(--shadow-ambient);
            position: relative;
          }

          .map-image {
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: contrast(1.25) saturate(0.5) brightness(1.1);
          }

          .map-label {
            position: absolute;
            bottom: 24px;
            left: 24px;
            background-color: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(8px);
            padding: 1rem;
            border-radius: var(--border-radius-lg);
            display: flex;
            align-items: center;
            gap: 12px;
            border: 1px solid rgba(117, 119, 126, 0.1);
            box-shadow: var(--shadow-ambient);
          }

          .footer {
            background-color: var(--primary);
            color: var(--on-primary);
            padding: 64px 0;
          }

          .footer-grid {
            display: grid;
            grid-template-columns: 1fr;
            gap: var(--gutter);
            max-width: var(--container-max);
            margin: 0 auto;
            padding: 0 var(--gutter);
          }

          @media (min-width: 768px) {
            .footer-grid {
              grid-template-columns: repeat(4, 1fr);
            }
          }

          .footer-brand {
            font-size: 24px;
            font-weight: 700;
            font-family: 'Manrope', sans-serif;
            margin-bottom: 1rem;
          }

          .footer-text {
            color: rgba(255, 255, 255, 0.8);
            line-height: 1.6;
          }

          .footer-links {
            display: flex;
            flex-direction: column;
            gap: 12px;
          }

          .footer-link {
            color: rgba(255, 255, 255, 0.8);
            text-decoration: none;
            transition: color 0.3s;
          }

          .footer-link:hover {
            color: #ffdea5;
            text-decoration: underline;
            text-underline-offset: 4px;
          }

          /* Responsive */
          @media (min-width: 768px) {
            .nav-desktop {
              display: flex;
            }
            .mobile-menu-btn {
              display: none;
            }
          }

          @media (max-width: 767px) {
            .page-header { padding: 10vw 5vw 48px; }
            .page-header h1 {
              font-size: 32px;
            }
            .page-header p {
              font-size: 16px;
            }
            .info-card, .subgrid-card {
              padding: 1.5rem;
              flex-direction: column;
              align-items: flex-start;
              gap: 1rem;
            }
            .btn-submit {
              width: 100%;
              justify-content: center;
            }
            .map-container { height: 320px; }
          }
        `}
      </style>

      <Navbar activePage="contact" />

      {/* Main Content */}
      <main>
        <div className="container page-header">
          <h1>Hubungi Kami</h1>
          <p>
            Pusat layanan informasi dan komunikasi Perkumpulan Profesi Likuidator Indonesia.
            Kami siap membantu menjawab pertanyaan Anda terkait keanggotaan, sertifikasi, dan program profesi.
          </p>
        </div>

        <div className="container">
          <div className="contact-grid">
            <div>
              <div className="info-card">
                <div className="icon-circle">
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                    location_on
                  </span>
                </div>
                <div>
                  <h3>Kantor Pusat</h3>
                  <p>
                    Gedung Profesi Legal Lt. 4<br />
                    Jl. Jend. Sudirman Kav. 50<br />
                    Jakarta Pusat, 10220<br />
                    Indonesia
                  </p>
                </div>
              </div>
              <div className="subgrid-group">
                <div className="subgrid-card">
                  <div className="icon-circle">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      call
                    </span>
                  </div>
                  <div>
                    <h4>Telepon</h4>
                    <p>+62 21 555 0123</p>
                  </div>
                </div>
                <div className="subgrid-card">
                  <div className="icon-circle">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      mail
                    </span>
                  </div>
                  <div>
                    <h4>Email</h4>
                    <p>sekretariat@ppli.or.id</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="form-card">
              <h2>Kirim Pesan</h2>
              <form onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Nama Lengkap</label>
                    <input
                      type="text"
                      id="name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Alamat Email</label>
                    <input
                      type="email"
                      id="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subjek / Keperluan</label>
                  <input
                    type="text"
                    id="subject"
                    placeholder="Informasi Pendaftaran Sertifikasi"
                    value={formData.subject}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Pesan</label>
                  <textarea
                    id="message"
                    rows="5"
                    placeholder="Tuliskan pesan Anda secara detail..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>
                <button type="submit" className="btn-submit">
                  Kirim Pesan
                  <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
                    send
                  </span>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="map-section">
          <div className="container">
            <div className="map-container">
              <img
                className="map-image"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvQOFlx6CX89a7uWH5Rtil-OOtqmT0P4rIHavsmedBsm2cX8OlLRwADc86HfJBOnIMqhR0zVJqxFhYsaaLfjb5FBFHT6flOoBjF7NyJUDWZkL44gGNko2LWJAh0hOiL3ue5ZhvpHq-q0rVZuX9rezQZZJwuPbder-vsfYtP9Q53yNpo64yWUH8TgaVdfsssJDnmJxoCIP-EpuY2h8n2gD1m8l_XuJuJFFFA6ury5QvKLO7TUbHBcYG7ieUm7R_t8w6b-8YW37KlESN"
                alt="Peta Lokasi Kantor PPLI"
              />
              <div className="map-label">
                <span className="material-symbols-outlined">pin_drop</span>
                <span style={{ fontWeight: 'bold' }}>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">PPLI</div>
            <p className="footer-text">
              © 2024 Perkumpulan Profesi Likuidator Indonesia. Seluruh Hak Cipta Dilindungi.
            </p>
          </div>
          <div className="footer-links">
            <Link to="/kebijakan-privasi" className="footer-link">Kebijakan Privasi</Link>
            <Link to="/syarat-ketentuan" className="footer-link">Syarat &amp; Ketentuan</Link>
            <Link to="/peta-situs" className="footer-link">Peta Situs</Link>
            <Link to="/bantuan" className="footer-link">Bantuan</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;