import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import MahkamahAgungImg from './assets/image/Mahkamah_Agung2.jpeg';

const Berita = () => {
  const [activePage, setActivePage] = useState(1);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 768);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const newsCards = [
    {
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDKQPWYzvu2ZEYD5U844HMkLh2rIkk5UbMa-czDIt01wCvqA_W2ZgVhYLEvC1wDYZJPLdfWZKDdPIhMqnhSajDuN9fLxW4KT-Ei3WUtjlfHzvv_CYdvIORGZ7hdwv7gZ3vlFCivAeQ_ivz73qLXyXupCFxN_vTOltHqF9UVTsQ5B7lagvq9YODQvy0LrsFIox73VgF4c36hR0fVaWvI6c0B5Y6RzNLHRJQ4OLZZ5sGtuPnUukyXZ_6r_KmijiXADplTqHXSRm4z9ynq',
      kategori: 'Regulasi',
      tanggal: '18 Okt 2024',
      judul: 'Simposium Nasional Tata Kelola Aset Kripto dalam Kepailitan',
      deskripsi: 'Menghadapi era digital, PPLI menyelenggarakan simposium perdana yang membahas kerangka kerja hukum untuk mengamankan dan mendistribusikan aset digital dalam proses likuidasi.',
    },
    {
      img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAuNufifFRCGjhijz-duaKKqGK5o39HjdR09MvE2NmL03jt58CpUCrjCpYZtJ0PknhcmkVKCntlaJazNQvtGqnjD9oRC-GihNtIuWnJP_8P2I_J0Mlw2E9M9zdgBIqLSSUcsRKxuOmv65WY8VoQ9AoHoDs6yor3jd8PbZQcF058c19lfNJiIc0m8KZeMqjs0kM0draXYtgNaoiud-Sl04TwfLQPNo0pazabiMPk2RSNvnSnvehpNlRqlHQ2Cf0-KzHglDdN7SDsLP55',
      kategori: 'Edukasi',
      tanggal: '12 Okt 2024',
      judul: 'Pembukaan Pendaftaran Sertifikasi Likuidator Gelombang IV',
      deskripsi: 'Program sertifikasi profesional kembali dibuka. Kurikulum tahun ini telah diperbarui untuk mencakup studi kasus kepailitan lintas batas (cross-border insolvency).',
    },
    {
      img: MahkamahAgungImg,
      kategori: 'Putusan Hukum',
      tanggal: '05 Okt 2024',
      judul: 'Analisis Putusan Mahkamah Agung Terkait Hak Istimewa Karyawan',
      deskripsi: 'Tim Legal PPLI memberikan bedah kasus mendalam mengenai hirarki pembayaran hutang, khususnya menyangkut pesangon dalam proses kepailitan berskala besar.',
    },
  ];

  const filteredNews = newsCards.filter(card =>
    card.judul.toLowerCase().includes(search.toLowerCase()) ||
    card.deskripsi.toLowerCase().includes(search.toLowerCase()) ||
    card.kategori.toLowerCase().includes(search.toLowerCase())
  );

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
        }

        h1, h2, h3, h4 { font-family: 'Manrope', sans-serif; }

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


        /* ── Page Header ── */







        .mobile-menu {
          background: white;
          padding: 16px var(--gutter);
          border-bottom: 1px solid var(--outline);
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .mobile-menu a {
          text-decoration: none;
          color: var(--text-muted);
          font-size: 15px;
          font-weight: 500;
          padding: 10px 0;
          border-bottom: 1px solid var(--outline);
        }

        .mobile-menu a:last-child { border-bottom: none; }
        .mobile-menu a.active { color: var(--primary); font-weight: 700; }

        /* ── Page Header (UPDATED TO CENTER) ── */
        .page-header-section {
          padding: 64px var(--gutter);
          max-width: var(--container-max);
          margin: 0 auto;
          border-bottom: 1px solid var(--outline);
          text-align: center; /* Membuat teks rata tengah */
        }

        .page-header-section h1 {
          font-size: clamp(32px, 6vw, 52px);
          color: var(--primary);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.2;
          margin-bottom: 16px;
        }

        .page-header-section p {
          font-size: clamp(15px, 2vw, 18px);
          color: var(--text-muted);
          line-height: 1.7;
          max-width: 680px;
          margin: 0 auto; /* Menengahkan container teks paragraf */
        }

        /* ── Featured Section ── */
        .featured-section {
          padding: 64px var(--gutter);
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .featured-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
          cursor: pointer;
        }

        .featured-img-wrap {
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid var(--outline);
          box-shadow: 0 4px 20px rgba(26,43,72,0.05);
          position: relative;
        }

        .featured-img-wrap img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          transition: transform 0.7s ease-out;
          display: block;
        }

        .featured-grid:hover .featured-img-wrap img { transform: scale(1.05); }

        .featured-badge {
          position: absolute;
          top: 20px;
          left: 20px;
          background: white;
          padding: 6px 14px;
          border-radius: 4px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--secondary);
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        .featured-content {
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 32px;
          background: var(--surface-container-low);
          border-radius: 8px;
          border: 1px solid var(--outline);
          transition: background 0.3s;
        }

        .featured-grid:hover .featured-content { background: var(--surface-container); }

        .featured-date {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-muted);
          margin-bottom: 16px;
        }

        .featured-date .material-symbols-outlined { font-size: 16px; }

        .featured-content h2 {
          font-size: clamp(22px, 3vw, 30px);
          color: var(--primary);
          font-weight: 700;
          line-height: 1.3;
          margin-bottom: 16px;
          transition: color 0.3s;
        }

        .featured-grid:hover .featured-content h2 { color: var(--secondary); }

        .featured-content p {
          font-size: 15px;
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 32px;
          display: -webkit-box;
          -webkit-line-clamp: 4;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .featured-link {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 15px;
          font-weight: 700;
          color: var(--primary);
          text-decoration: none;
          margin-top: auto;
        }

        .featured-grid:hover .featured-link .material-symbols-outlined {
          transform: translateX(4px);
          transition: transform 0.2s;
        }

        /* ── News Grid Section ── */
        .news-section {
          padding: 0 var(--gutter) var(--section-gap);
          max-width: var(--container-max);
          margin: 0 auto;
        }

        .news-header {
          display: flex;
          flex-direction: column;
          gap: 16px;
          margin-bottom: 32px;
        }

        .news-header h3 {
          font-size: clamp(20px, 3vw, 26px);
          color: var(--primary);
          font-weight: 700;
        }

        .search-wrap {
          position: relative;
          width: 100%;
          max-width: 320px;
        }

        .search-wrap .material-symbols-outlined {
          position: absolute;
          left: 12px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 20px;
          color: var(--text-muted);
        }

        .search-input {
          width: 100%;
          padding: 10px 16px 10px 40px;
          background: white;
          border: 1px solid rgba(117,119,126,0.25);
          border-radius: 4px;
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          color: var(--text-main);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .search-input:focus {
          border-color: var(--primary);
          box-shadow: 0 0 0 2px rgba(3,22,50,0.08);
        }

        /* News Cards Grid */
        .news-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 24px;
        }

        .news-card {
          background: white;
          border-radius: 8px;
          border: 1px solid var(--outline);
          box-shadow: 0 4px 20px rgba(26,43,72,0.03);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: box-shadow 0.3s;
        }

        .news-card:hover { box-shadow: 0 8px 30px rgba(26,43,72,0.08); }

        .news-card-img {
          aspect-ratio: 16/10;
          overflow: hidden;
          position: relative;
        }

        .news-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s;
        }

        .news-card:hover .news-card-img img { transform: scale(1.05); }

        .news-card-img-placeholder {
          width: 100%;
          aspect-ratio: 16/10;
          background: var(--surface-container-low);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .news-card-img-placeholder .material-symbols-outlined {
          font-size: 64px;
          color: rgba(3,22,50,0.12);
        }

        .placeholder-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(3,22,50,0.04), transparent);
        }

        .news-card-body {
          padding: 24px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .news-card-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 12px;
        }

        .news-kategori {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          color: var(--secondary);
        }

        .news-tanggal {
          font-size: 13px;
          color: var(--text-muted);
        }

        .news-card-body h3 {
          font-size: 18px;
          color: var(--primary);
          font-weight: 700;
          line-height: 1.35;
          margin-bottom: 10px;
          transition: color 0.2s;
        }

        .news-card:hover .news-card-body h3 { color: var(--secondary); }

        .news-card-body p {
          font-size: 14px;
          color: var(--text-muted);
          line-height: 1.6;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 24px;
        }

        .news-card-footer {
          margin-top: auto;
          padding-top: 16px;
          border-top: 1px solid var(--outline);
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 700;
          color: var(--primary);
        }

        .news-card-footer .material-symbols-outlined { font-size: 20px; }

        /* ── Pagination ── */
        .pagination {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin-top: 48px;
        }

        .page-btn {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          border: 1px solid rgba(117,119,126,0.2);
          background: transparent;
          color: var(--text-muted);
          font-size: 14px;
          font-family: 'Inter', sans-serif;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }

        .page-btn:hover:not(:disabled) { background: var(--surface-container); color: var(--primary); }
        .page-btn:disabled { opacity: 0.4; cursor: not-allowed; }

        .page-btn.active {
          background: var(--primary);
          color: white;
          font-weight: 700;
          border-color: var(--primary);
        }

        .page-dots {
          color: var(--text-muted);
          padding: 0 4px;
          font-size: 14px;
        }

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

        .footer-brand h3 {
          font-family: 'Manrope', sans-serif;
          font-size: 22px;
          font-weight: 800;
          color: white;
          margin-bottom: 12px;
        }

        .footer-brand p {
          font-size: 14px;
          opacity: 0.8;
          line-height: 1.6;
          max-width: 360px;
        }

        .footer h4 {
          font-family: 'Manrope', sans-serif;
          font-size: 17px;
          font-weight: 700;
          color: white;
          margin-bottom: 16px;
        }

        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .footer-links a {
          color: rgba(255,255,255,0.8);
          text-decoration: none;
          font-size: 14px;
          transition: color 0.2s;
          display: inline-block;
        }
        .footer-links a:hover { color: var(--secondary-fixed); text-decoration: underline; }

        .footer-contact {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .footer-contact-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          color: rgba(255,255,255,0.8);
          font-size: 14px;
          line-height: 1.5;
        }

        .footer-contact-item .material-symbols-outlined {
          font-size: 20px;
          flex-shrink: 0;
          margin-top: 2px;
        }

        .footer-copy {
          max-width: var(--container-max);
          margin: 48px auto 0;
          padding-top: 24px;
          border-top: 1px solid rgba(255,255,255,0.1);
          text-align: center;
          font-size: 13px;
          color: rgba(255,255,255,0.5);
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .page-header-section { padding: 10vw 5vw; }
          .featured-section { padding: 0 5vw 10vw; }
          .news-section { padding: 0 5vw 10vw; }
          .footer { padding: 10vw 5vw; }
          .featured-img-wrap img { height: 240px; }
          .featured-content { padding: 24px; }
          .search-wrap { width: 100%; }
        }

        @media (min-width: 768px) {
          .nav-links { display: flex; }
          .menu-toggle { display: none !important; }

          .news-header { flex-direction: row; align-items: center; justify-content: space-between; }
          .search-wrap { width: 280px; }

          .news-grid { grid-template-columns: repeat(2, 1fr); }
          .footer-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (min-width: 1024px) {
          .featured-grid { grid-template-columns: 8fr 4fr; }
          .featured-img-wrap img { height: 480px; }

          .news-grid { grid-template-columns: repeat(3, 1fr); }
          .footer-grid { grid-template-columns: 1fr 1fr 1fr 1fr; }
        }
      `}</style>

      {/* Navbar Shared Component */}
      <Navbar activePage="berita" />

      <main style={{ minHeight: '100vh' }}>
        {/* Page Header (Centered Content) */}
        <section className="page-header-section">
          <h1>Pusat Informasi & Regulasi</h1>
          <p>
            Pembaruan resmi, analisis hukum, dan pengumuman strategis dari Perkumpulan Profesi
            Likuidator Indonesia untuk mendukung integritas profesional.
          </p>
        </section>

        {/* Featured */}
        <section className="featured-section">
          <div className="featured-grid">
            <div className="featured-img-wrap">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCbBcwj9Jmx3ZXM8OEU5h9CDe6Jzo2AJGTbVMArZQ1RehHafpu7meenkwMlw8ItMXfzcXRb49v1VDHOuHlKHTq35XhwGVgr63vV8s0dZyTVYJfNxya4CjnIOFBEjh38YnOLcO0mWcK4Qk2Jrzphjis-skEcp-U6JQX2xLZsaVN_kNRsx2SxtUBQiZeaSQ4kWIaZEame_gi04NENpUhe1gtnttkqkCmYvcdiMhO-BgxzY9X8TZCXLkEUOQMGJ0RyitlRDryYh17xgc-_"
                alt="Featured News"
              />
              <div className="featured-badge">Pengumuman Resmi</div>
            </div>

            <div className="featured-content">
              <div className="featured-date">
                <span className="material-symbols-outlined">calendar_today</span>
                24 Oktober 2024
              </div>
              <h2>Pembaruan Standar Operasional Prosedur Likuidasi Perusahaan Terbuka</h2>
              <p>
                Dewan Kehormatan PPLI telah merilis penyesuaian terbaru terkait panduan etika dan
                standar operasional dalam penanganan aset perusahaan publik. Penyesuaian ini selaras
                dengan regulasi OJK terkini untuk memastikan transparansi maksimal.
              </p>
              <a href="#" className="featured-link">
                Baca Selengkapnya
                <span className="material-symbols-outlined">arrow_forward</span>
              </a>
            </div>
          </div>
        </section>

        {/* News Grid */}
        <section className="news-section">
          <div className="news-header">
            <h3>Berita Terbaru</h3>
            <div className="search-wrap">
              <span className="material-symbols-outlined">search</span>
              <input
                type="text"
                className="search-input"
                placeholder="Cari arsip berita..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="news-grid">
            {filteredNews.map((card, i) => (
              <article className="news-card" key={i}>
                {card.img ? (
                  <div className="news-card-img">
                    <img src={card.img} alt={card.judul} />
                  </div>
                ) : (
                  <div className="news-card-img-placeholder">
                    <span className="material-symbols-outlined">gavel</span>
                    <div className="placeholder-overlay" />
                  </div>
                )}

                <div className="news-card-body">
                  <div className="news-card-meta">
                    <span className="news-kategori">{card.kategori}</span>
                    <span className="news-tanggal">{card.tanggal}</span>
                  </div>
                  <h3>{card.judul}</h3>
                  <p>{card.deskripsi}</p>
                  <div className="news-card-footer">
                    Selengkapnya
                    <span className="material-symbols-outlined">arrow_outward</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Pagination */}
          <div className="pagination">
            <button className="page-btn" disabled>
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            {[1, 2, 3].map(p => (
              <button
                key={p}
                className={`page-btn${activePage === p ? ' active' : ''}`}
                onClick={() => setActivePage(p)}
              >
                {p}
              </button>
            ))}
            <span className="page-dots">...</span>
            <button className="page-btn">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>PPLI</h3>
            <p>
              Perkumpulan Profesi Likuidator Indonesia. Menegakkan integritas dan profesionalisme
              dalam praktik likuidasi dan kepailitan.
            </p>
          </div>

          <div />

          <div>
            <h4>Tautan Penting</h4>
            <div className="footer-links">
              <Link to="/kebijakan-privasi">Kebijakan Privasi</Link>
              <Link to="/syarat-ketentuan">Syarat & Ketentuan</Link>
              <Link to="/peta-situs">Peta Situs</Link>
              <Link to="/bantuan">Bantuan</Link>
            </div>
          </div>

          <div>
            <h4>Kontak Kami</h4>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <span className="material-symbols-outlined">location_on</span>
                <span>Gedung PPLI, Jl. Sudirman Kav. 50<br />Jakarta Selatan, 12930</span>
              </div>
              <div className="footer-contact-item">
                <span className="material-symbols-outlined">mail</span>
                <span>info@ppli.or.id</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-copy">
          © 2024 Perkumpulan Profesi Likuidator Indonesia. Seluruh Hak Cipta Dilindungi.
        </div>
      </footer>
    </>
  );
};

export default Berita;