import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { X, Sliders, Maximize } from 'lucide-react';
import { useOyun, HEDEF_CARKLAR, BASLANGIC_CARKLAR } from '../context/OyunContext';
import { useYetki } from '../context/YetkiContext';
import { soundEngine } from '../utils/soundEngine';

export default function EgitmenPaneli() {
  const navigate = useNavigate();
  const location = useLocation();
  const { yetkiAyarla } = useYetki();
  const {
    egitmenPaneliAcik,
    setEgitmenPaneliAcik,
    setOyunBasladi,
    setOda1Tamam,
    setOda2Tamam,
    setOda3Tamam,
    setOda4Tamam,
    setKasaTamam,
    setCarkDegerleri,
    setTerminalSifreCozuldu,
    setGeriSayimAktif,
    setKalanSaniye,
    sesAcik,
    setSesAcik,
    oyunuSifirla
  } = useOyun();

  if (!egitmenPaneliAcik) return null;

  const odayaGit = (yol) => {
    setOyunBasladi(true);
    navigate(yol);
    setEgitmenPaneliAcik(false);
  };

  const sonrakiOdayiAc = () => {
    setOyunBasladi(true);
    if (location.pathname === '/' || location.pathname === '/oda-1') {
      setCarkDegerleri(HEDEF_CARKLAR);
      setOda1Tamam(true);
      navigate('/oda-2');
    } else if (location.pathname === '/oda-2') {
      setTerminalSifreCozuldu(true);
      setOda2Tamam(true);
      setGeriSayimAktif(false);
      navigate('/oda-3');
    } else if (location.pathname === '/oda-3' || location.pathname === '/kasa') {
      setOda3Tamam(true);
      yetkiAyarla('Admin');
      navigate('/oda-4');
    } else if (location.pathname === '/oda-4') {
      setOda4Tamam(true);
      navigate('/hazine-kasasi');
    } else if (location.pathname === '/hazine-kasasi') {
      setKasaTamam(true);
      soundEngine.finalSesi();
      navigate('/final');
    }
    setEgitmenPaneliAcik(false);
  };

  const tamEkranAcKapat = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  return (
    <div
      className="modal-arkaplan"
      onClick={() => setEgitmenPaneliAcik(false)}
    >
      <div className="modal-icerik" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.12)',
            paddingBottom: '0.85rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <Sliders color="var(--accent-cyan)" size={22} />
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.25rem',
                color: 'var(--accent-cyan)'
              }}
            >
              SUNUM KONTROL PANELİ (Ctrl + Shift + E)
            </h2>
          </div>
          <button
            type="button"
            className="btn btn-kucuk"
            onClick={() => setEgitmenPaneliAcik(false)}
          >
            <X size={18} />
          </button>
        </div>

        <div className="egitmen-grid">
          <div className="egitmen-grup">
            <h4>HIZLI GEÇİŞ</h4>
            <button type="button" className="btn btn-kucuk" onClick={() => odayaGit('/oda-1')}>
              Oda 1
            </button>
            <button type="button" className="btn btn-kucuk" onClick={() => odayaGit('/oda-2')}>
              Oda 2
            </button>
            <button type="button" className="btn btn-kucuk" onClick={() => odayaGit('/oda-3')}>
              Oda 3
            </button>
            <button type="button" className="btn btn-kucuk" onClick={() => odayaGit('/oda-4')}>
              Oda 4
            </button>
            <button type="button" className="btn btn-kucuk" onClick={() => odayaGit('/hazine-kasasi')}>
              Kasa
            </button>
            <button type="button" className="btn btn-kucuk" onClick={() => odayaGit('/final')}>
              Özet Ekranı
            </button>
          </div>

          <div className="egitmen-grup">
            <h4>AKIŞ KONTROLÜ</h4>
            <button type="button" className="btn btn-kucuk btn-basari" onClick={sonrakiOdayiAc}>
              Sonraki Adıma Geç
            </button>
            <button
              type="button"
              className="btn btn-kucuk"
              onClick={() => {
                setCarkDegerleri(BASLANGIC_CARKLAR);
                setTerminalSifreCozuldu(false);
                setGeriSayimAktif(false);
                setKalanSaniye(5);
              }}
            >
              Oda 1-2 Sıfırla
            </button>
          </div>

          <div className="egitmen-grup">
            <h4>GÖRÜNÜM &amp; GENEL</h4>
            <button type="button" className="btn btn-kucuk" onClick={() => setSesAcik((prev) => !prev)}>
              Ses ({sesAcik ? 'Açık' : 'Kapalı'})
            </button>
            <button type="button" className="btn btn-kucuk" onClick={tamEkranAcKapat}>
              <Maximize size={14} /> Tam Ekran
            </button>
            <button
              type="button"
              className="btn btn-kucuk btn-tehlike"
              onClick={() => {
                oyunuSifirla();
                navigate('/');
                setEgitmenPaneliAcik(false);
              }}
            >
              Oyunu Sıfırla
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}