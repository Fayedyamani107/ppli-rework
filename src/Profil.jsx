import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';

const Profil = () => {
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);

  React.useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const boardMembers = [
    {
      name: 'Dr. Budi Santoso, S.H., M.H.',
      role: 'Ketua Umum',
      desc: 'Memiliki pengalaman lebih dari 20 tahun dalam bidang hukum kepailitan dan likuidasi korporasi berskala nasional maupun multinasional.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAvDWePuw_WnX2usB0u92bdwFHTTojHpRKUehR1VSkJjJVd4TerUXl0Z2xzqaoTHgkgbHRYk8MEJ6VTKF6emgN-QCF6-1qhbzDyE4rYtGhbbkKZuWQFhjv6PTUsJIYq4W2mD97pnAGW1M5w4CeEyc9kWTW4sKf3Nx7TC1MHE4-F39TYVzuI2nSvu0nqY9RM8QmzUo0fvjvPntlYttuTK0fE9jLP5nYX3raKR-4he_Odr-z5kjI3QArTYdAk6xN44PLH_gSYtx7XUgrp',
    },
    {
      name: 'Siti Aminah, S.E., Ak., C.P.A.',
      role: 'Sekretaris Jenderal',
      desc: 'Ahli akuntansi forensik dengan rekam jejak panjang dalam mengawal proses audit dan penyelesaian aset dalam berbagai kasus likuidasi kompleks.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0pdPA8jcb4j7_hh0i-5KXliAV9d1nO1HlvFS6mf1Ex9gZ52BaAEWsa4zaY4WymfB5ksA_V4ESeuWbjA1R1bP9znKClGUUSgndoAL-WJoCRpbLUc6k_pGSZmFLRvxdPLkZFHXzjzghFHVAxu5_K41qhfsEqwwHiDXLd6rZMPAMR-5F2RtlIEgRMhGmHY0JA0V7xxsFLY9chz9HIOU-602v9lH-iALE8dVWzgxnZGaN9eNexq7n-szRvKaJSfl9bnag165-TLai-Mjx',
    },
    {
      name: 'Ahmad Hidayat, S.H., LL.M.',
      role: 'Bendahara Umum',
      desc: 'Spesialis hukum komersial internasional yang fokus pada restrukturisasi utang dan manajemen risiko finansial selama proses transisi perusahaan.',
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCF5nAkal_pMzSDh8le_XRT2EOeAiMR8X6TV2ehTM2k6KErCZFsnmLNmTQtZRgT2V66-vRwk8YGUCzn01YZFmU-KGLiLQHrOexVcNlvoh_lQxQjWwnYDKL1Uh_sVU0MyFdR8IOd3KyQ1N1Xqlw5ea85WziwcO5FLrc0-U9JyHClU5P5FkDsQ5pBDjeLbYFdvP7XchJFiw5cQ2yAz6fWP4VDRDgqTwxpRxREqqvu1pF30jSlDHc1-58Q-TGzrf5ZgGxuP8llBtFHLviH',
    },
    {
      name: 'Dr. Diana Kusuma, S.H., M.Kn.',
      role: 'Ketua Bidang Pendidikan',
      desc: 'Pakar hukum perusahaan dengan dedikasi tinggi dalam mengembangkan modul pelatihan dan kurikulum sertifikasi standar bagi para calon likuidator.',
      img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800',
    },
    {
      name: 'Rizki Pratama, S.H., M.BA.',
      role: 'Ketua Bidang Kemitraan',
      desc: 'Profesional yang ahli dalam membangun relasi strategis antara PPLI dengan instansi pemerintah, lembaga peradilan, dan firma hukum internasional.',
      img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800',
    }
  ];

  const sliderRef = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    if (!sliderRef.current) return;
    const scrollLeft = sliderRef.current.scrollLeft;
    const firstChild = sliderRef.current.children[0];
    if (!firstChild) return;
    
    const itemWidth = firstChild.clientWidth + 28;
    const newActive = Math.round(scrollLeft / itemWidth);
    if (newActive !== activeSlide) {
      setActiveSlide(newActive);
    }
  };

  const scrollToSlide = (index) => {
    if (!sliderRef.current) return;
    const firstChild = sliderRef.current.children[0];
    if (!firstChild) return;

    const itemWidth = firstChild.clientWidth + 28;
    sliderRef.current.scrollTo({
      left: index * itemWidth,
      behavior: 'smooth'
    });
  };

  const nextSlide = () => {
    if (activeSlide < boardMembers.length - 1) scrollToSlide(activeSlide + 1);
    else scrollToSlide(0);
  };

  const prevSlide = () => {
    if (activeSlide > 0) scrollToSlide(activeSlide - 1);
    else scrollToSlide(boardMembers.length - 1);
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&family=Manrope:wght@600;700;800&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0&display=swap');

        :root {
          --primary: #031632;
          --secondary: #775a19;
          --background: #f9f9ff;
          --surface: #ffffff;
          --surface-container: #e7eeff;
          --surface-container-low: #f0f3ff;
          --text-main: #111c2c;
          --text-muted: #44474d;
          --outline: rgba(117, 119, 126, 0.15);
          --on-primary: #ffffff;
          --container-max: 1280px;
          --section-gap: 80px;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          background: var(--background);
          color: var(--text-main);
          font-family: 'Inter', sans-serif;
          line-height: 1.6;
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
          word-wrap: normal;
          direction: ltr;
          -webkit-font-smoothing: antialiased;
        }

        /* ── Hero ── */
        .hero-profil {
          position: relative;
          background: var(--primary);
          color: var(--on-primary);
          padding: var(--section-gap) 24px;
          overflow: hidden;
          text-align: left; /* Memastikan container hero rata kiri */
        }

        .hero-profil-bg {
          position: absolute;
          inset: 0;
          background-image: url('https://lh3.googleusercontent.com/aida-public/AB6AXuAXJKe1H_qhi2c_5hVVhUeTGeJ8tYl7Vc2plBzd34Os-y7FYOEdj_5WXdTvAtahwXCOdLi-3u6is2L-GeAPdMnQPRRKOpsXf8XCzEXlhadymD75IZYlo02v5hXv2wgBt8IVAXd0r5FdkRa06dRad3qvGTjMs90HP_eAgKI0pEzN3iR-4rvwPAQIYwaO_-1TSimfcLpy-r2Sz7u-jDJZqG6MFjLj5Be4eVxjibipPG8n4LRYKsvpoPmXdsrN49XNqAzdzzgj9PrquwDY');
          background-size: cover;
          background-position: center;
          opacity: 0.2;
        }

        .hero-profil-inner {
          position: relative;
          z-index: 1;
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .hero-profil h1 {
          font-size: clamp(32px, 6vw, 56px);
          font-weight: 700;
          margin-bottom: 24px;
          letter-spacing: -0.02em;
          line-height: 1.2;
          text-align: left; /* Judul rata kiri */
        }

        .hero-profil p {
          font-size: clamp(16px, 2vw, 18px);
          opacity: 0.85;
          max-width: 620px;
          line-height: 1.7;
          text-align: left; /* Paragraf hero rata kiri */
        }

        /* ── Visi Misi ── */
        .visi-misi-section {
          padding: var(--section-gap) 24px;
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .visi-misi-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }

        .vm-card {
          background: var(--surface-container);
          border-radius: 12px;
          padding: 40px;
          border: 1px solid var(--outline);
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
          position: relative;
          overflow: hidden;
          transition: transform 0.3s;
        }

        .vm-card:hover { transform: translateY(-4px); }

        .vm-card-bar {
          position: absolute;
          top: 0;
          left: 0;
          width: 6px;
          height: 100%;
          background: var(--secondary);
        }

        .vm-card-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 20px;
        }

        .vm-icon {
          width: 48px;
          height: 48px;
          background: var(--primary);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          flex-shrink: 0;
        }

        .vm-card h2 {
          font-size: 28px;
          color: var(--primary);
          font-weight: 700;
        }

        .vm-card p {
          color: var(--text-muted);
          font-size: 15px;
          line-height: 1.7;
          text-align: left; /* Diubah dari justify ke left agar konsisten */
        }

        .misi-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .misi-list li {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          color: var(--text-muted);
          font-size: 15px;
          line-height: 1.6;
        }

        .misi-list .material-symbols-outlined {
          color: var(--secondary);
          flex-shrink: 0;
          margin-top: 2px;
        }

        /* ── Board ── */
        .board-section {
          padding: var(--section-gap) 24px;
          background: var(--surface-container-low);
        }

        .board-inner {
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .board-header {
          text-align: left; /* Header pengurus diubah rata kiri */
          margin-bottom: 56px;
        }

        .board-header .label-caps {
          display: block;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--secondary);
          margin-bottom: 12px;
        }

        .board-header h2 {
          font-size: clamp(28px, 4vw, 36px);
          color: var(--primary);
          font-weight: 700;
        }

        .board-header .divider {
          width: 80px;
          height: 4px;
          background: var(--secondary);
          margin: 20px 0 0; /* Margin auto diubah ke 0 untuk rata kiri */
          border-radius: 2px;
        }

        .board-slider-track {
          display: flex;
          gap: 28px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scroll-behavior: smooth;
          -webkit-overflow-scrolling: touch;
          scrollbar-width: none;
          padding: 10px 0 20px 0;
        }

        .board-slider-track::-webkit-scrollbar {
          display: none;
        }

        .board-card {
          flex: 0 0 100%;
          scroll-snap-align: start;
          background: white;
          border-radius: 8px;
          border: 1px solid var(--outline);
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
          overflow: hidden;
        }

        .slider-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          background: white;
          border: 1px solid var(--outline);
          border-radius: 50%;
          display: none;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: var(--primary);
          z-index: 10;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          transition: all 0.2s;
        }
        
        .slider-arrow:hover {
          background: var(--primary);
          color: white;
          border-color: var(--primary);
        }
        
        .slider-arrow.prev { left: -24px; }
        .slider-arrow.next { right: -24px; }

        .slider-dots {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-top: 12px;
        }
        
        .slider-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #cbd5e1;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .slider-dot.active {
          background: var(--secondary);
          width: 24px;
          border-radius: 4px;
        }

        .board-card-img {
          width: 100%;
          height: 280px;
          overflow: hidden;
        }

        .board-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }

        .board-card:hover .board-card-img img { transform: scale(1.05); }

        .board-card-body { padding: 24px; text-align: left; }

        .board-card-body h3 {
          font-size: 20px;
          color: var(--primary);
          font-weight: 700;
          margin-bottom: 12px;
          line-height: 1.3;
        }

        .board-card-divider {
          width: 100%;
          height: 2px;
          background: var(--secondary);
          margin-bottom: 12px;
        }

        .board-card-role {
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--secondary);
          margin-bottom: 12px;
        }

        .board-card-desc {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-align: left;
        }

        /* ── Footer ── */
        .footer {
          background: var(--primary);
          color: white;
          padding: var(--section-gap) 24px;
        }

        .footer-grid {
          max-width: var(--container-max);
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 40px;
          text-align: left;
        }

        .footer h4 {
          font-family: 'Manrope', sans-serif;
          font-size: 18px;
          font-weight: 700;
          margin-bottom: 16px;
        }

        .footer p, .footer a {
          font-size: 14px;
          opacity: 0.8;
          line-height: 1.8;
          color: white;
          text-decoration: none;
        }

        .footer a:hover { opacity: 1; text-decoration: underline; }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .footer-contact-item {
          display: flex;
          align-items: center;
          gap: 8px;
          opacity: 0.8;
          font-size: 14px;
        }

        .footer-copy {
          max-width: var(--container-max);
          margin: 40px auto 0;
          padding-top: 20px;
          border-top: 1px solid rgba(255,255,255,0.1);
          font-size: 12px;
          opacity: 0.6;
          text-align: left; /* Rata kiri untuk copyright footer */
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .hero-profil { padding: 10vw 5vw; }
          .hero-profil h1 { font-size: 32px; }
          .visi-misi-section { padding: 10vw 5vw; }
          .board-section { padding: 10vw 5vw; }
          .footer { padding: 10vw 5vw; }
          .vm-card { padding: 24px; }
          .board-card-img { height: auto; aspect-ratio: 4/3; }
        }

        @media (min-width: 768px) {
          .nav-links { display: flex; }
          .menu-toggle { display: none !important; }
          .visi-misi-grid { grid-template-columns: 1fr 1fr; gap: 40px; }
          .board-card { flex: 0 0 calc(50% - 14px); }
          .footer-grid { grid-template-columns: repeat(2, 1fr); }
          .slider-arrow { display: flex; }
        }

        @media (min-width: 1024px) {
          .board-card { flex: 0 0 calc(33.333% - 18.66px); }
          .footer-grid { grid-template-columns: 2fr 1fr 1fr 1fr; }
        }
      `}</style>

      <Navbar activePage="profil" />

      <main>
        {/* Hero */}
        <section className="hero-profil">
          <div className="hero-profil-bg" />
          <div className="hero-profil-inner">
            <h1>Tentang PPLI</h1>
            <p>
              Perkumpulan Profesi Likuidator Indonesia (PPLI) adalah wadah tunggal dan otoritas
              perwakilan bagi para profesional likuidator di Indonesia, berkomitmen pada integritas
              dan standar kompetensi tinggi.
            </p>
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="visi-misi-section">
          <div className="visi-misi-grid">
            {/* Visi */}
            <div className="vm-card">
              <div className="vm-card-bar" />
              <div className="vm-card-header">
                <div className="vm-icon">
                  <span className="material-symbols-outlined">visibility</span>
                </div>
                <h2>Visi</h2>
              </div>
              <p>
                Menjadi organisasi profesi likuidator yang berstandar internasional, terpercaya,
                dan menjadi mitra strategis dalam penegakan hukum dan tatanan ekonomi nasional.
                Kami bertujuan untuk memajukan profesi likuidator melalui pendidikan, sertifikasi,
                dan advokasi yang berkelanjutan.
              </p>
            </div>

            {/* Misi */}
            <div className="vm-card">
              <div className="vm-card-bar" />
              <div className="vm-card-header">
                <div className="vm-icon">
                  <span className="material-symbols-outlined">flag</span>
                </div>
                <h2>Misi</h2>
              </div>
              <ul className="misi-list">
                {[
                  'Menyelenggarakan pendidikan dan pelatihan berkesinambungan untuk meningkatkan kompetensi anggota.',
                  'Menetapkan dan mengawasi pelaksanaan standar etika profesi likuidator yang ketat.',
                  'Berperan aktif dalam pengembangan regulasi yang berkaitan dengan kepailitan dan likuidasi.',
                ].map((item, i) => (
                  <li key={i}>
                    <span className="material-symbols-outlined">check_circle</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Board of Directors */}
        <section className="board-section">
          <div className="board-inner">
            <div className="board-header">
              <span className="label-caps">Struktur Organisasi</span>
              <h2>Pengurus Pusat</h2>
              <div className="divider" />
            </div>

            <div style={{ position: 'relative' }}>
              <button className="slider-arrow prev" onClick={prevSlide}>
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              
              <div 
                className="board-slider-track" 
                ref={sliderRef}
                onScroll={handleScroll}
              >
                {boardMembers.map((member, i) => (
                  <div className="board-card" key={i}>
                    <div className="board-card-img">
                      <img src={member.img} alt={member.role} />
                    </div>
                    <div className="board-card-body">
                      <h3>{member.name}</h3>
                      <div className="board-card-divider" />
                      <p className="board-card-role">{member.role}</p>
                      <p className="board-card-desc">{member.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button className="slider-arrow next" onClick={nextSlide}>
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>

            <div className="slider-dots">
              {boardMembers.map((_, i) => (
                <div 
                  key={i} 
                  className={`slider-dot ${i === activeSlide ? 'active' : ''}`}
                  onClick={() => scrollToSlide(i)}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h4>PPLI</h4>
            <p>Perkumpulan Profesi Likuidator Indonesia.</p>
          </div>
          <div>
            <h4>Tautan Navigasi</h4>
            <div className="footer-links">
              {['Kebijakan Privasi', 'Syarat & Ketentuan', 'Peta Situs', 'Bantuan'].map(link => (
                <a key={link} href="#">{link}</a>
              ))}
            </div>
          </div>
          <div>
            <h4>Hubungi Kami</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="footer-contact-item">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>mail</span>
                <span>info@ppli.or.id</span>
              </div>
              <div className="footer-contact-item">
                <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>phone</span>
                <span>+62 21 1234 5678</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end' }}>
            <p style={{ opacity: 0.7, fontSize: '13px' }}>
              © 2024 Perkumpulan Profesi Likuidator Indonesia.<br />Seluruh Hak Cipta Dilindungi.
            </p>
          </div>
        </div>
        <div className="footer-copy">
          © 2024 Perkumpulan Profesi Likuidator Indonesia. Seluruh Hak Cipta Dilindungi.
        </div>
      </footer>
    </>
  );
};

export default Profil;