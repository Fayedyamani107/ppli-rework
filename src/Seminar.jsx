import Navbar from './Navbar';

const Seminar = () => {
  // Data agenda untuk memudahkan maintenance
  const agendas = [
    {
      type: "SEMINAR NASIONAL",
      title: "Tantangan Likuidasi Perusahaan Terbuka Pasca UU Cipta Kerja",
      date: "15 Agustus 2024",
      time: "09:00 - 15:00 WIB",
      location: "Hotel Mulia, Jakarta",
      price: "Rp 2.500.000,-",
      image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800",
    },
    {
      type: "WEBINAR",
      title: "Teknik Valuasi Aset Tak Berwujud",
      date: "22 Agustus 2024",
      description: "Sesi online intensif membahas metodologi terkini dalam menilai kekayaan intelektual dan goodwill saat likuidasi.",
      price: "Rp 750.000,-",
      isCompact: true
    },
    {
      type: "WORKSHOP TEKNIS",
      title: "Pemberesan Pajak Perusahaan Pailit",
      date: "05-06 September 2024",
      location: "PPLI Training Center",
      description: "Praktik pengisian SPT dan penyelesaian sengketa pajak dalam konteks kepailitan dan likuidasi.",
      isSimple: true
    },
    {
      type: "SERTIFIKASI",
      title: "Program Sertifikasi Likuidator Angkatan XXII",
      date: "20 Sep - 10 Okt 2024",
      location: "Hybrid (Online & Offline)",
      description: "Pendidikan dasar komprehensif bagi calon profesional likuidator untuk mendapatkan sertifikasi PPLI.",
      isSimple: true
    }
  ];

  return (
    <div className="seminar-page" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh' }}>
      <style>
        {`
          .seminar-hero {
            background: white;
            padding: 60px 0;
            margin-bottom: 40px;
          }
          .hero-card {
            max-width: 1100px;
            margin: 0 auto;
            display: flex;
            background: #f0f4f8;
            border-radius: 12px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0,0,0,0.05);
          }
          .hero-text { padding: 50px; flex: 1; }
          .hero-image { flex: 1; background: url('https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&q=80&w=800') center/cover; }
          
          .container { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
          .section-title { border-left: 4px solid #C28D24; padding-left: 15px; margin-bottom: 30px; }
          
          .agenda-grid {
            display: grid;
            grid-template-columns: 2fr 1fr;
            gap: 25px;
            margin-bottom: 25px;
          }
          .card {
            background: white;
            border-radius: 8px;
            overflow: hidden;
            border: 1px solid #e0e0e0;
            display: flex;
            flex-direction: column;
          }
          .card-img { height: 200px; background-size: cover; background-position: center; position: relative; }
          .badge { 
            position: absolute; top: 15px; left: 15px; 
            background: #031632; color: white; padding: 4px 12px; 
            font-size: 10px; font-weight: bold; border-radius: 4px;
          }
          .card-body { padding: 25px; flex-grow: 1; }
          .meta-info { display: flex; gap: 15px; font-size: 13px; color: #666; margin: 15px 0; }
          .price-row { 
            display: flex; justify-content: space-between; align-items: center; 
            padding-top: 20px; border-top: 1px solid #eee; margin-top: auto;
          }
          .btn-daftar { 
            color: #031632; text-decoration: none; font-weight: bold; 
            display: flex; align-items: center; gap: 5px; font-size: 14px;
          }
          
          .footer-simple { background: #031632; color: white; padding: 60px 0; margin-top: 80px; }
          .footer-container { display: flex; justify-content: space-between; gap: 40px; }
          .bottom-grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 25px; }
          
          @media (max-width: 768px) {
            .hero-card { flex-direction: column; }
            .hero-text { padding: 30px 20px; }
            .hero-image { min-height: 250px; }
            .agenda-grid { grid-template-columns: 1fr; }
            .bottom-grid { grid-template-columns: 1fr; }
            .footer-container { flex-direction: column; gap: 30px; }
            .footer-simple { padding: 40px 0; }
            .meta-info { flex-direction: column; gap: 8px; }
          }
        `}
      </style>

      {/* Navbar Shared Component */}
      <Navbar activePage="program" />

      {/* Hero Section */}
      <section className="seminar-hero">
        <div className="hero-card">
          <div className="hero-text">
            <span style={{ color: '#C28D24', fontWeight: 'bold', fontSize: '12px' }}>PENDIDIKAN BERKELANJUTAN</span>
            <h1 style={{ fontSize: '42px', margin: '15px 0', color: '#031632' }}>Seminar & Workshop PPLI</h1>
            <p style={{ color: '#666', lineHeight: '1.6', marginBottom: '30px' }}>
              Tingkatkan kompetensi dan integritas profesional Anda melalui program pendidikan berkelanjutan kami. 
              Dapatkan wawasan terbaru mengenai regulasi dan praktik likuidasi terkini.
            </p>
            {/* Perbaikan: Menambahkan tanda petik pada 'white' untuk mencegah error */}
            <button style={{ 
              background: '#031632', 
              color: 'white', 
              padding: '12px 25px', 
              border: 'none', 
              borderRadius: '4px', 
              fontWeight: 'bold',
              cursor: 'pointer'
            }}>
              Lihat Jadwal
            </button>
          </div>
          <div className="hero-image"></div>
        </div>
      </section>

      {/* Agenda Section */}
      <div className="container">
        <div className="section-title">
          <h2 style={{ fontSize: '28px', color: '#031632' }}>Agenda Terdekat</h2>
          <p style={{ color: '#888' }}>Daftar sekarang untuk mengamankan tempat Anda.</p>
        </div>

        <div className="agenda-grid">
          {/* Main Large Card */}
          <div className="card">
            <div className="card-img" style={{ backgroundImage: `url(${agendas[0].image})` }}>
              <div className="badge">{agendas[0].type}</div>
            </div>
            <div className="card-body">
              <div className="meta-info">
                <span>📅 {agendas[0].date}</span>
                <span>🕒 {agendas[0].time}</span>
                <span>📍 {agendas[0].location}</span>
              </div>
              <h3 style={{ fontSize: '20px', marginBottom: '15px' }}>{agendas[0].title}</h3>
              <p style={{ fontSize: '14px', color: '#666' }}>Analisis mendalam mengenai implikasi regulasi terbaru terhadap proses likuidasi perusahaan Tbk, dengan studi kasus komprehensif.</p>
              <div className="price-row">
                <span style={{ fontWeight: 'bold' }}>{agendas[0].price}</span>
                <a href="#" className="btn-daftar">Daftar →</a>
              </div>
            </div>
          </div>

          {/* Sidebar Card */}
          <div className="card" style={{ background: '#f8f9fa' }}>
            <div className="card-body">
              <div style={{ background: '#C28D24', color: 'white', display: 'inline-block', padding: '2px 8px', fontSize: '10px', borderRadius: '2px' }}>WEBINAR</div>
              <div style={{ margin: '15px 0', fontSize: '13px' }}>📅 22 Agustus 2024</div>
              <h3 style={{ fontSize: '18px', marginBottom: '15px' }}>{agendas[1].title}</h3>
              <p style={{ fontSize: '13px', color: '#666' }}>{agendas[1].description}</p>
              <div className="price-row" style={{ border: 'none' }}>
                <span style={{ fontSize: '14px', fontWeight: 'bold' }}>{agendas[1].price}</span>
                <a href="#" className="btn-daftar" style={{ fontSize: '12px' }}>DAFTAR</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Cards Grid */}
        <div className="bottom-grid">
          {agendas.slice(2).map((item, index) => (
            <div className="card" key={index}>
              <div className="card-body">
                <div style={{ color: '#C28D24', fontSize: '10px', fontWeight: 'bold', marginBottom: '10px' }}>{item.type}</div>
                <div style={{ fontSize: '12px', color: '#888', marginBottom: '10px' }}>📅 {item.date} | 📍 {item.location}</div>
                <h4 style={{ fontSize: '16px', marginBottom: '10px' }}>{item.title}</h4>
                <p style={{ fontSize: '12px', color: '#666', marginBottom: '20px' }}>{item.description}</p>
                <button style={{ width: '100%', padding: '10px', background: 'none', border: '1px solid #ddd', borderRadius: '4px', cursor: 'pointer' }}>Detail & Registrasi</button>
              </div>
            </div>
          ))}

          {/* FGD Card khusus sesuai gambar desain */}
          <div className="card" style={{ background: '#031632', color: 'white' }}>
            <div className="card-body">
              <div style={{ color: '#C28D24', fontSize: '10px', fontWeight: 'bold' }}>FGD</div>
              <h4 style={{ margin: '20px 0 10px 0' }}>FGD: Perlindungan Hukum Likuidator</h4>
              <div style={{ fontSize: '12px', marginBottom: '20px' }}>📅 15 Nov 2024 | <span style={{ color: '#C28D24' }}>Khusus Anggota</span></div>
              <a href="#" style={{ color: 'white', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '12px' }}>RSVP →</a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="footer-simple">
        <div className="container footer-container">
          <div>
            <h3>PPLI</h3>
            <p style={{ maxWidth: '300px', fontSize: '13px', marginTop: '15px', opacity: 0.7 }}>Perkumpulan Profesi Likuidator Indonesia adalah wadah tunggal organisasi profesi likuidator yang independen dan profesional di Indonesia.</p>
          </div>
          <div>
            <h4>Tautan Pantas</h4>
            <ul style={{ listStyle: 'none', padding: 0, fontSize: '13px', marginTop: '15px' }}>
              <li style={{ marginBottom: '8px' }}>Kebijakan Privasi</li>
              <li style={{ marginBottom: '8px' }}>Syarat & Ketentuan</li>
              <li style={{ marginBottom: '8px' }}>Peta Situs</li>
            </ul>
          </div>
          <div>
            <h4>Kontak</h4>
            <p style={{ fontSize: '13px', opacity: 0.7 }}>Graha PPLI, Lt. 3<br/>Jl. Jend. Sudirman Kav. 28<br/>Jakarta Selatan, 12920</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Seminar;