import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, RotateCcw, Spade } from 'lucide-react';
import { useOyun } from '../context/OyunContext';
import { soundEngine } from '../utils/soundEngine';

const OGRENILEN_KONULAR = [
  'Bileşen Mimarisi',
  'Props & State',
  'useState',
  'useEffect',
  'useContext',
  'Koşullu & Liste Render',
  'Form Yönetimi',
  'İstemci Taraflı Yönlendirme',
  'Vite Geliştirme & Derleme',
  'Yeniden Kullanılabilirlik'
];

export default function Final() {
  const navigate = useNavigate();
  const { bulunanKart, oyunuSifirla } = useOyun();

  useEffect(() => {
    soundEngine.finalSesi();
  }, []);

  const handleYenidenBaslat = () => {
    oyunuSifirla();
    navigate('/');
  };

  return (
    <main className="oda-konteyner anim-giris" style={{ alignItems: 'center' }}>
      <div
        className="panel-kutu"
        style={{
          maxWidth: '1150px',
          width: '100%',
          textAlign: 'center',
          borderColor: 'var(--status-success)',
          boxShadow: '0 0 50px rgba(0, 230, 118, 0.2)'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}
        >
          <CheckCircle2 size={72} color="var(--status-success)" />
        </div>

        <div
          style={{
            fontFamily: 'var(--font-mono)',
            color: 'var(--accent-cyan)',
            letterSpacing: '2px',
            fontSize: '1.05rem',
            marginBottom: '0.5rem'
          }}
        >
          4 ODA TAMAMLANDI // KASA AÇILDI // OYUN SONA ERDİ
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem, 4vw, 3.2rem)',
            color: 'var(--status-success)',
            marginBottom: '0.75rem'
          }}
        >
          OYUN BİTTİ – KART KASADAN ÇIKARILDI
        </h1>

        <p
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#fff',
            marginBottom: '1.25rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem'
          }}
        >
          <Spade size={22} color="var(--accent-cyan)" />
          <span>
            Kasadan Çıkan Kart: {bulunanKart ? bulunanKart.etiket : 'Kart Girişi Yapılmadı'}
          </span>
        </p>

        <div>
          <h3
            style={{
              fontFamily: 'var(--font-mono)',
              color: 'var(--text-secondary)',
              fontSize: '1rem'
            }}
          >
            SUNUM KONULARI ÖZETİ:
          </h3>
          <div className="konu-etiketleri">
            {OGRENILEN_KONULAR.map((konu) => (
              <span key={konu} className="konu-rozet">
                {konu}
              </span>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '2rem' }}>
          <button
            type="button"
            className="btn"
            onClick={handleYenidenBaslat}
            style={{ fontSize: '1.1rem', padding: '0.9rem 2rem' }}
          >
            <RotateCcw size={20} />
            <span>YENİ KART İLE YENİDEN BAŞLAT</span>
          </button>
        </div>
      </div>
    </main>
  );
}