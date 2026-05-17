import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './home';
import Profil from './Profil';
import Program from './Program'; // Ini bakal nampilin Sertifikasi Likuidator (CPL)
import Seminar from './Seminar'; // Lu harus buat file Seminar.jsx buat desain Seminar & Workshop
import Kalender from './Kalender';
import Berita from './Berita';
import Contact from './Contact';

function App() {
  return (
    <Router basename={process.env.PUBLIC_URL}>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/profil" element={<Profil />} />
          
          {/* --- UPDATE BAGIAN PROGRAM --- */}
          {/* Rute untuk halaman Pelatihan & Sertifikasi */}
          <Route path="/program/pelatihan" element={<Program />} />
          
          {/* Rute untuk halaman Seminar & Workshop */}
          <Route path="/program/seminar" element={<Seminar />} />
          
          {/* Fallback: kalau orang ngetik /program doang, arahin ke pelatihan */}
          <Route path="/program" element={<Program />} />
          {/* ----------------------------- */}

          <Route path="/kalender" element={<Kalender />} />
          <Route path="/berita" element={<Berita />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;