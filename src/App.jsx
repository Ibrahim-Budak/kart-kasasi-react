import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { YetkiProvider } from './context/YetkiContext';
import { OyunProvider, useOyun } from './context/OyunContext';
import UstBar from './components/UstBar';
import Modal from './components/Modal';
import EgitmenPaneli from './components/EgitmenPaneli';
import Giris from './pages/Giris';
import Oda1 from './pages/Oda1';
import Oda2 from './pages/Oda2';
import Oda3 from './pages/Oda3';
import Oda4 from './pages/Oda4';
import Kasa from './pages/Kasa';
import Final from './pages/Final';
import OylaMobil from './pages/OylaMobil';

function UygulamaIcerigi() {
  const location = useLocation();
  const { oyunBasladi } = useOyun();

  if (location.pathname === '/oyla') {
    return <OylaMobil />;
  }

  const ustBarGoster = oyunBasladi || location.pathname !== '/';

  return (
    <div className="app-shell">
      <div className="tarama-cizgisi" />
      {ustBarGoster && <UstBar />}

      <Routes>
        <Route path="/" element={<Giris />} />
        <Route path="/oda-1" element={<Oda1 />} />
        <Route path="/oda-2" element={<Oda2 />} />
        <Route path="/oda-3" element={<Oda3 />} />
        <Route path="/kasa" element={<Oda3 />} />
        <Route path="/oda-4" element={<Oda4 />} />
        <Route path="/hazine-kasasi" element={<Kasa />} />
        <Route path="/final" element={<Final />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <Modal />
      <EgitmenPaneli />
    </div>
  );
}

export default function App() {
  return (
    <YetkiProvider>
      <OyunProvider>
        <BrowserRouter>
          <UygulamaIcerigi />
        </BrowserRouter>
      </OyunProvider>
    </YetkiProvider>
  );
}