import React from 'react';
import { useLocation } from 'react-router-dom';
import {
  ShieldAlert,
  Volume2,
  VolumeX,
  Lightbulb,
  Sliders,
  UserCheck,
  UserX
} from 'lucide-react';
import { useYetki } from '../context/YetkiContext';
import { useOyun } from '../context/OyunContext';

export default function UstBar() {
  const location = useLocation();
  const { yetki } = useYetki();
  const {
    oda1Tamam,
    oda2Tamam,
    oda3Tamam,
    oda4Tamam,
    kasaTamam,
    toplananIpuclari,
    setIpucuModaliAcik,
    setEgitmenPaneliAcik,
    sesAcik,
    setSesAcik
  } = useOyun();

  const mevcutOdaAdi = () => {
    switch (location.pathname) {
      case '/':
        return 'SAHNE GİRİŞİ';
      case '/oda-1':
        return 'ODA 01 / 04';
      case '/oda-2':
        return 'ODA 02 / 04';
      case '/oda-3':
      case '/kasa':
        return 'ODA 03 / 04';
      case '/oda-4':
        return 'ODA 04 / 04';
      case '/hazine-kasasi':
        return 'KART KASASI';
      case '/final':
        return 'ÖZET EKRANI';
      default:
        return 'SİSTEM';
    }
  };

  return (
    <header className="ust-bar">
      <div className="logo-alani">
        <ShieldAlert size={26} />
        <span>KART KASASI // REACT SUNUM OYUNU</span>
      </div>

      <div className="ilerleme-durumu">
        <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
          {mevcutOdaAdi()}
        </span>
        <span>|</span>
        <span
          className={`oda-rozet ${
            oda1Tamam ? 'tamamlandi' : location.pathname === '/oda-1' ? 'aktif' : ''
          }`}
        >
          O1 {oda1Tamam ? '✓' : '•'}
        </span>
        <span
          className={`oda-rozet ${
            oda2Tamam ? 'tamamlandi' : location.pathname === '/oda-2' ? 'aktif' : ''
          }`}
        >
          O2 {oda2Tamam ? '✓' : '•'}
        </span>
        <span
          className={`oda-rozet ${
            oda3Tamam
              ? 'tamamlandi'
              : location.pathname === '/oda-3' || location.pathname === '/kasa'
              ? 'aktif'
              : ''
          }`}
        >
          O3 {oda3Tamam ? '✓' : '•'}
        </span>
        <span
          className={`oda-rozet ${
            oda4Tamam ? 'tamamlandi' : location.pathname === '/oda-4' ? 'aktif' : ''
          }`}
        >
          O4 {oda4Tamam ? '✓' : '•'}
        </span>
        <span
          className={`oda-rozet ${
            kasaTamam ? 'tamamlandi' : location.pathname === '/hazine-kasasi' ? 'aktif' : ''
          }`}
        >
          KASA {kasaTamam ? '✓' : '🔒'}
        </span>
      </div>

      <div className="ust-bar-aksiyonlar">
        <div
          className={`durum-etiketi ${
            yetki === 'Admin' ? 'yetki-admin' : 'yetki-misafir'
          }`}
        >
          {yetki === 'Admin' ? <UserCheck size={17} /> : <UserX size={17} />}
          <span>YETKİ: {yetki.toUpperCase()}</span>
        </div>

        <button
          type="button"
          className="btn btn-kucuk"
          onClick={() => setIpucuModaliAcik(true)}
          title="Soruları ve Notları Görüntüle"
        >
          <Lightbulb size={16} />
          <span>SORULAR ({toplananIpuclari.length})</span>
        </button>

        <button
          type="button"
          className="btn btn-kucuk"
          onClick={() => setSesAcik((prev) => !prev)}
          title={sesAcik ? 'Sesi Kapat' : 'Sesi Aç'}
        >
          {sesAcik ? <Volume2 size={17} /> : <VolumeX size={17} />}
        </button>

        <button
          type="button"
          className="btn btn-kucuk"
          onClick={() => setEgitmenPaneliAcik(true)}
          title="Eğitmen Kontrol Paneli (Ctrl + Shift + E)"
        >
          <Sliders size={16} />
          <span>EĞİTMEN</span>
        </button>
      </div>
    </header>
  );
}