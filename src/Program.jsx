import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import HeroBg from './assets/image/home-image2.png';

const Program = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sertifikasiData = [
    {
      modul: 'Hukum Kepailitan Dasar',
      deskripsi: 'Pemahaman komprehensif mengenai kerangka hukum kepailitan dan Penundaan Kewajiban Pembayaran Utang (PKPU) di Indonesia.',
      durasi: '24 Jam',
    },
    {
      modul: 'Akuntansi & Audit Likuidasi',
      deskripsi: 'Teknik audit forensik, penilaian aset, dan restrukturisasi finansial yang diperlukan dalam proses pemberesan harta pailit.',
      durasi: '32 Jam',
      alt: true,
    },
    {
      modul: 'Etika Profesi Likuidator',
      deskripsi: 'Standar perilaku, benturan kepentingan, dan tanggung jawab hukum seorang kurator dan pengurus dalam menjalankan tugas profesi.',
      durasi: '16 Jam',
    },
    {
      modul: 'Ujian Komprehensif (Ujian Tulis & Wawancara)',
      deskripsi: 'Evaluasi akhir yang menilai pemahaman teoritis dan kemampuan praktis calon anggota dalam menangani kasus simulasi kompleks.',
      durasi: '2 Hari',
      alt: true,
    },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap');

        :root {
          --primary: #031632;
          --secondary: #775a19;
          --secondary-fixed: #ffdea5;
          --background: #f9f9ff;
          --surface: #f9f9ff;
          --surface-container: #e7eeff;
          --surface-container-low: #f0f3ff;
          --surface-container-lowest: #ffffff;
          --text-main: #111c2c;
          --text-muted: #44474d;
          --outline: rgba(117,119,126,0.15);
          --on-primary: #ffffff;
          --on-secondary: #ffffff;
          --container-max: 1280px;
          --section-gap: 80px;
          --gutter: 24px;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: var(--background);
          color: var(--text-main);
          font-family: 'Inter', sans-serif;
          line-height: 1.6;
          min-height: 100vh;
        }

        h1, h2, h3 { font-family: 'Manrope', sans-serif; }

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
          direction: ltr;
          -webkit-font-smoothing: antialiased;
          vertical-align: middle;
        }

        /* ── Navbar ── */

        /* ── Hero ── */
        .hero-program {
          padding: 64px var(--gutter) var(--section-gap);
          border-bottom: 1px solid var(--outline);
          background: var(--surface);
        }

        .hero-program-inner {
          max-width: var(--container-max);
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 48px;
          align-items: center;
        }

        .hero-text { flex: 1; }

        .label-caps {
          display: block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--secondary);
          margin-bottom: 16px;
        }

        .hero-program h1 {
          font-size: clamp(32px, 6vw, 52px);
          color: var(--primary);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin-bottom: 20px;
        }

        .hero-program p {
          font-size: clamp(15px, 2vw, 18px);
          color: var(--text-muted);
          max-width: 600px;
          line-height: 1.7;
          margin-bottom: 32px;
        }

        .hero-btns {
          display: flex;
          flex-wrap: wrap;
          gap: 16px;
        }

        .btn-primary {
          background: var(--primary);
          color: white;
          padding: 14px 32px;
          border-radius: 4px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 600;
          transition: opacity 0.2s;
        }
        .btn-primary:hover { opacity: 0.88; }

        .btn-outline {
          border: 1px solid var(--outline);
          color: var(--primary);
          padding: 14px 32px;
          border-radius: 4px;
          text-decoration: none;
          font-size: 15px;
          transition: background 0.2s;
        }
        .btn-outline:hover { background: var(--surface-container); }

        .hero-image-wrap {
          flex: 1;
          width: 100%;
        }

        .hero-image-box {
          width: 100%;
          aspect-ratio: 4/3;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid var(--outline);
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
          position: relative;
        }

        .hero-image-box img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .hero-image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top right, rgba(3,22,50,0.2), transparent);
        }

        /* ── Sertifikasi ── */
        .sertifikasi-section {
          padding: var(--section-gap) var(--gutter);
          background: var(--surface);
        }

        .section-inner {
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          max-width: 720px;
          margin: 0 auto 48px;
        }

        .section-header h2 {
          font-size: clamp(26px, 4vw, 36px);
          color: var(--primary);
          font-weight: 700;
          margin: 12px 0;
        }

        .section-header p {
          color: var(--text-muted);
          font-size: 15px;
          line-height: 1.7;
        }

        .table-wrap {
          background: white;
          border: 1px solid var(--outline);
          border-radius: 8px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
        }

        .table-scroll { overflow-x: auto; }

        table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }

        thead tr {
          background: var(--primary);
          color: white;
        }

        thead th {
          padding: 16px 24px;
          font-size: 15px;
          font-family: 'Manrope', sans-serif;
          font-weight: 600;
        }

        thead th.center { text-align: center; width: 120px; }

        tbody tr {
          border-bottom: 1px solid rgba(117,119,126,0.08);
          transition: background 0.15s;
        }

        tbody tr:hover { background: var(--surface-container-low); }
        tbody tr.alt { background: rgba(19,24,26,0.02); }
        tbody tr.alt:hover { background: var(--surface-container-low); }

        tbody td {
          padding: 20px 24px;
          vertical-align: top;
          color: var(--text-muted);
          font-size: 14px;
          line-height: 1.6;
        }

        tbody td.modul {
          font-weight: 600;
          color: var(--primary);
          font-size: 15px;
        }

        tbody td.center { text-align: center; }

        .table-footer {
          background: var(--surface-container-low);
          padding: 16px 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          border-top: 1px solid var(--outline);
          align-items: flex-start;
        }

        .table-footer p {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .btn-daftar {
          background: var(--primary);
          color: white;
          border: none;
          padding: 10px 24px;
          border-radius: 4px;
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          cursor: pointer;
          white-space: nowrap;
          transition: opacity 0.2s;
        }
        .btn-daftar:hover { opacity: 0.88; }

        /* ── Seminar ── */
        .seminar-section {
          padding: var(--section-gap) var(--gutter);
          background: var(--background);
          border-top: 1px solid var(--outline);
        }

        .seminar-header {
          display: flex;
          flex-direction: column;
          gap: 24px;
          margin-bottom: 40px;
        }

        .seminar-header-text h2 {
          font-size: clamp(26px, 4vw, 36px);
          color: var(--primary);
          font-weight: 700;
          margin: 12px 0 8px;
        }

        .seminar-header-text p {
          color: var(--text-muted);
          font-size: 15px;
          line-height: 1.7;
          max-width: 600px;
        }

        .link-all {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--primary);
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s;
          white-space: nowrap;
          align-self: flex-start;
        }
        .link-all:hover { color: var(--secondary); }

        /* Bento Grid */
        .bento-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        /* Featured Card */
        .card-featured {
          position: relative;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid var(--outline);
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
          min-height: 380px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
        }

        .card-featured img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.7s;
        }

        .card-featured:hover img { transform: scale(1.05); }

        .card-featured-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(3,22,50,0.92) 0%, rgba(3,22,50,0.4) 50%, transparent 100%);
        }

        .card-featured-body {
          position: relative;
          z-index: 1;
          padding: 32px;
          color: white;
        }

        .card-featured-meta {
          display: flex;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
          margin-bottom: 16px;
        }

        .badge-seminar {
          background: var(--secondary);
          color: white;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 4px 12px;
          border-radius: 3px;
        }

        .card-featured-meta span {
          font-size: 13px;
          opacity: 0.9;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .card-featured-body h3 {
          font-size: clamp(20px, 3vw, 26px);
          font-weight: 700;
          line-height: 1.3;
          max-width: 600px;
          margin-bottom: 12px;
        }

        .card-featured-body p {
          font-size: 14px;
          opacity: 0.9;
          max-width: 560px;
          line-height: 1.6;
          margin-bottom: 16px;
        }

        .card-featured-body a {
          color: white;
          font-size: 13px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 4px;
          text-decoration: none;
        }
        .card-featured-body a:hover { text-decoration: underline; }

        /* Standard Card */
        .card-std {
          background: white;
          border-radius: 8px;
          border: 1px solid var(--outline);
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
          display: flex;
          flex-direction: column;
          transition: box-shadow 0.2s;
        }
        .card-std:hover { box-shadow: 0 8px 30px rgba(26,43,72,0.08); }

        .card-std-img {
          aspect-ratio: 16/9;
          overflow: hidden;
          border-bottom: 1px solid var(--outline);
        }
        .card-std-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }
        .card-std:hover .card-std-img img { transform: scale(1.05); }

        .card-std-body {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
        }

        .card-std-body h3 {
          font-size: 18px;
          color: var(--primary);
          font-weight: 700;
          line-height: 1.3;
          margin: 8px 0 6px;
        }

        .card-std-body p {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-std-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid var(--outline);
        }

        .card-std-footer span {
          font-size: 13px;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .card-std-footer a { color: var(--primary); text-decoration: none; transition: color 0.2s; }
        .card-std-footer a:hover { color: var(--secondary); }

        /* Dark Card (Masterclass) */
        .card-dark {
          background: var(--primary);
          color: white;
          border-radius: 8px;
          border: 1px solid var(--outline);
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
          display: flex;
          flex-direction: column;
        }

        .card-dark-body {
          padding: 24px;
          flex: 1;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
        }

        .card-dark-body .label-caps { color: var(--secondary-fixed); margin-bottom: 0; }

        .card-dark-body h3 {
          font-size: 18px;
          font-weight: 700;
          line-height: 1.3;
          color: white;
          margin: 8px 0 6px;
        }

        .card-dark-body p {
          font-size: 13px;
          opacity: 0.8;
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .card-dark-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 16px;
          border-top: 1px solid rgba(255,255,255,0.15);
        }

        .card-dark-footer span {
          font-size: 13px;
          opacity: 0.9;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        .card-dark-footer a { color: var(--secondary-fixed); text-decoration: none; transition: color 0.2s; }
        .card-dark-footer a:hover { color: white; }

        /* Webinar List Card */
        .card-webinar {
          background: white;
          border-radius: 8px;
          border: 1px solid var(--outline);
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
          transition: background 0.2s;
        }
        .card-webinar:hover { background: var(--surface-container-low); }

        .card-webinar-inner {
          display: flex;
          gap: 24px;
          align-items: center;
        }

        .webinar-date-box {
          flex-shrink: 0;
          width: 64px;
          height: 64px;
          background: var(--surface-container);
          border: 1px solid var(--outline);
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--primary);
        }

        .webinar-date-box .day {
          font-size: 24px;
          font-family: 'Manrope', sans-serif;
          font-weight: 700;
          line-height: 1;
        }

        .webinar-date-box .month {
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--text-muted);
        }

        .card-webinar-text h3 {
          font-size: 17px;
          color: var(--primary);
          font-weight: 700;
          margin: 4px 0 6px;
          line-height: 1.3;
        }

        .card-webinar-text p {
          font-size: 13px;
          color: var(--text-muted);
          line-height: 1.5;
        }

        .btn-daftar-outline {
          border: 1px solid var(--outline);
          color: var(--primary);
          padding: 10px 24px;
          border-radius: 4px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          text-align: center;
          transition: background 0.2s, color 0.2s;
          align-self: flex-start;
        }
        .btn-daftar-outline:hover { background: var(--primary); color: white; }

        /* ── Footer ── */
        .footer {
          background: var(--primary);
          color: white;
          padding: var(--section-gap) var(--gutter);
        }

        .footer-grid {
          max-width: var(--container-max);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
        }

        .footer h4 {
          font-family: 'Manrope', sans-serif;
          font-size: 17px;
          font-weight: 700;
          margin-bottom: 16px;
          color: var(--secondary-fixed);
        }

        .footer-brand h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: white;
          margin-bottom: 12px;
        }

        .footer p {
          font-size: 14px;
          opacity: 0.8;
          line-height: 1.7;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .footer-links a {
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s;
        }
        .footer-links a:hover { color: var(--secondary-fixed); text-decoration: underline; }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .hero-program { padding: 10vw 5vw 10vw; }
          .sertifikasi-section, .seminar-section, .footer { padding: 10vw 5vw; }
          .hero-program h1 { font-size: 32px; }
          .section-header h2 { font-size: 28px; }
          .btn-primary, .btn-outline, .btn-daftar { width: 100%; text-align: center; justify-content: center; }
          .hero-btns { flex-direction: column; width: 100%; }
        }

        @media (min-width: 768px) {
          .nav-links { display: flex; }
          .menu-toggle { display: none !important; }

          .hero-program-inner { flex-direction: row; align-items: center; }
          .hero-program p { margin-bottom: 32px; }

          .table-footer { flex-direction: row; justify-content: space-between; align-items: center; }

          .seminar-header { flex-direction: row; justify-content: space-between; align-items: flex-end; }
          .link-all { align-self: auto; }

          .bento-grid { grid-template-columns: repeat(2, 1fr); }
          .card-featured { grid-column: span 2; }
          .card-webinar { grid-column: span 2; flex-direction: row; align-items: center; justify-content: space-between; }
          .card-webinar-inner { flex: 1; }
          .btn-daftar-outline { align-self: center; white-space: nowrap; }

          .footer-grid { grid-template-columns: 2fr 1fr; }
        }

        @media (min-width: 1024px) {
          .bento-grid { grid-template-columns: repeat(3, 1fr); }
          .card-featured { grid-column: span 2; }
          .card-webinar { grid-column: span 2; }
          .footer-grid { grid-template-columns: 2fr 1fr 1fr; }
        }
      `}</style>

      <Navbar activePage="program" />

      <main>
        {/* Hero */}
        <section className="hero-program">
          <div className="hero-program-inner">
            <div className="hero-text">
              <span className="label-caps">Pengembangan Profesional</span>
              <h1>Program PPLI</h1>
              <p>
                Meningkatkan standar dan integritas profesi likuidator di Indonesia melalui program
                sertifikasi berstandar tinggi, seminar edukatif, dan workshop praktis yang komprehensif.
              </p>
              <div className="hero-btns">
                <a href="#sertifikasi" className="btn-primary">Lihat Sertifikasi</a>
                <a href="#seminar" className="btn-outline">Agenda Terdekat</a>
              </div>
            </div>

            <div className="hero-image-wrap">
              <div className="hero-image-box">
                <img
                  src={HeroBg}
                  alt="Profesional berdiskusi di ruang rapat"
                />
                <div className="hero-image-overlay" />
              </div>
            </div>
          </div>
        </section>

        {/* Sertifikasi */}
        <section className="sertifikasi-section" id="sertifikasi">
          <div className="section-inner">
            <div className="section-header">
              <span className="label-caps">Jalur Profesional</span>
              <h2>Sertifikasi Likuidator (CPL)</h2>
              <p>
                Program Sertifikasi Profesi Likuidator (Certified Professional Liquidator) dirancang
                untuk memastikan setiap praktisi memenuhi standar kompetensi, etika, dan pengetahuan
                hukum terkini yang disyaratkan oleh institusi.
              </p>
            </div>

            <div className="table-wrap">
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Modul / Persyaratan</th>
                      <th>Deskripsi</th>
                      <th className="center">Durasi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sertifikasiData.map((row, i) => (
                      <tr key={i} className={row.alt ? 'alt' : ''}>
                        <td className="modul">{row.modul}</td>
                        <td>{row.deskripsi}</td>
                        <td className="center">{row.durasi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="table-footer">
                <p>* Persyaratan pra-registrasi: Gelar S1 Hukum atau Ekonomi/Akuntansi dengan pengalaman kerja minimal 3 tahun.</p>
                <button className="btn-daftar">Daftar Sertifikasi</button>
              </div>
            </div>
          </div>
        </section>

        {/* Seminar & Workshop */}
        <section className="seminar-section" id="seminar">
          <div className="section-inner">
            <div className="seminar-header">
              <div className="seminar-header-text">
                <span className="label-caps">Edukasi Berkelanjutan</span>
                <h2>Seminar & Workshop</h2>
                <p>
                  Tingkatkan kompetensi Anda melalui program edukasi berkelanjutan yang dirancang
                  untuk membahas isu-isu kontemporer dan studi kasus terkini dalam industri.
                </p>
              </div>
              <a href="#" className="link-all">
                Lihat Semua Agenda
                <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>arrow_forward</span>
              </a>
            </div>

            <div className="bento-grid">
              {/* Featured */}
              <article className="card-featured">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCX1GKE9B9AwpsUQAlkeRAyaRxaUkKaWTrC3wMf58v0QdjfKohIGlGp4xnDaZ9aWpTTHGqX-N6x5Gu6WkxpjajQYa5Egvotyel8astTYTjZxjt8FxtStmmdnNCoNntv6yOmDDowIqv10sFnrCOp347EVCt_8ut6HtVTHTiODYDgJJcOwglUSTBgDrru_bTW_KbcMLIz94261Rq0J8d_63B8eK0i8HUhXhHJ5Wa69_CvSI6xaLTEi_nxHWydepWjYpbYEbQsvnwhkW4W"
                  alt="Seminar Nasional"
                />
                <div className="card-featured-overlay" />
                <div className="card-featured-body">
                  <div className="card-featured-meta">
                    <span className="badge-seminar">Seminar Nasional</span>
                    <span>
                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>calendar_month</span>
                      24 Oktober 2024
                    </span>
                  </div>
                  <h3>Tantangan Restrukturisasi Perusahaan di Era Ekonomi Digital</h3>
                  <p>
                    Diskusi panel tingkat tinggi yang menghadirkan pakar hukum kepailitan, regulator,
                    dan praktisi senior untuk membahas implikasi digitalisasi terhadap proses likuidasi.
                  </p>
                  <a href="#">
                    Detail Registrasi
                    <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>chevron_right</span>
                  </a>
                </div>
              </article>

              {/* Workshop Card */}
              <article className="card-std">
                <div className="card-std-img">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwhOjVkhnfwfdiByYp2PIfMz-TG0uZPOkZepzM-uGYCE53ULICQUWnWxxX1JEkacUBG54uVQ0epCPT0Ccs5K6UEraNIxlNWAzjJbkodd4v5bxlG9CExqGWvq23IyWXMBFvOJJaXEcNwQqqCsCjm5C9e4SNfjgTVsZXnmegCWXsASqACUrkBwQzXtcl6Ufg7ObrwiTy3aUfPE97nPpSPDWB-Ga6gdejl7pE0jROeRYex3Qgei3B0iCK77JvEpUsObvENgEeTB8mkUkV"
                    alt="Workshop kelompok kecil"
                  />
                </div>
                <div className="card-std-body">
                  <div>
                    <span className="label-caps">Workshop Teknis</span>
                    <h3>Teknik Valuasi Aset Tak Berwujud dalam Pailit</h3>
                    <p>Workshop intensif berfokus pada metodologi penilaian aset kekayaan intelektual dan goodwill saat perusahaan dinyatakan insolven.</p>
                  </div>
                  <div className="card-std-footer">
                    <span>
                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>event</span>
                      12 Nov 2024
                    </span>
                    <a href="#"><span className="material-symbols-outlined">arrow_forward</span></a>
                  </div>
                </div>
              </article>

              {/* Masterclass Dark Card */}
              <article className="card-dark">
                <div className="card-dark-body">
                  <div>
                    <span className="label-caps">Masterclass</span>
                    <h3>Strategi Negosiasi dengan Kreditor Sindikasi</h3>
                    <p>Sesi eksklusif bagi anggota PPLI untuk mempelajari taktik negosiasi kompleks yang melibatkan banyak pihak dengan kepentingan yang saling bertentangan.</p>
                  </div>
                  <div className="card-dark-footer">
                    <span>
                      <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>event</span>
                      05 Des 2024
                    </span>
                    <a href="#"><span className="material-symbols-outlined">arrow_forward</span></a>
                  </div>
                </div>
              </article>

              {/* Webinar List Card */}
              <article className="card-webinar">
                <div className="card-webinar-inner">
                  <div className="webinar-date-box">
                    <span className="day">18</span>
                    <span className="month">Des</span>
                  </div>
                  <div className="card-webinar-text">
                    <span className="label-caps">Webinar Series</span>
                    <h3>Pembaruan Regulasi Kepailitan Q4 2024</h3>
                    <p>Tinjauan komprehensif terhadap yurisprudensi terbaru dari Mahkamah Agung.</p>
                  </div>
                </div>
                <a href="#" className="btn-daftar-outline">Daftar</a>
              </article>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>PPLI</h3>
            <p>© 2024 Perkumpulan Profesi Likuidator Indonesia. Seluruh Hak Cipta Dilindungi.</p>
          </div>
          <div>
            <h4>Tautan Penting</h4>
            <ul className="footer-links">
              {['Kebijakan Privasi', 'Syarat & Ketentuan', 'Peta Situs', 'Bantuan'].map(link => (
                <li key={link}><a href="#">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Program;