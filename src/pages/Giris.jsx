import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Spade, Play, Loader2 } from 'lucide-react';
import { useOyun } from '../context/OyunContext';

export default function Giris() {
  const navigate = useNavigate();
  const { oyunuBaslat } = useOyun();
  const [baslatiliyor, setBaslatiliyor] = useState(false);

  const handleBaslat = () => {
    setBaslatiliyor(true);
    oyunuBaslat();
    setTimeout(() => {
      navigate('/oda-1');
    }, 800);
  };

  return (
    <section className="giris-sahne">
      <div className="giris-terminal-kutu anim-alarm">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '1rem'
          }}
        >
          <Spade size={64} color="var(--accent-cyan)" />
        </div>

        <h1 className="sistem-hata-baslik" style={{ color: 'var(--accent-cyan)', textShadow: '0 0 22px rgba(0, 240, 255, 0.55)' }}>
          HOCANIN KARTI KASADA
        </h1>

        <div className="hikaye-satirlari">
          <p>Derse başlamadan önce hocamız desteden bir iskambil kartı seçti.</p>
          <p style={{ color: 'var(--status-warning)', fontWeight: 700 }}>
            Seçilen kart kasada kilitli tutuluyor.
          </p>
          <p>4 odayı geçip modülleri aktifleştirerek kasaya ulaşacağız.</p>
          <p style={{ color: 'var(--accent-cyan)' }}>
            Kasaya ulaştığımızda seçilen kartı şifre olarak girip kartı kasadan çıkaracağız!
          </p>
        </div>

        <button
          type="button"
          className="btn baslat-btn-dev"
          onClick={handleBaslat}
          disabled={baslatiliyor}
        >
          {baslatiliyor ? (
            <>
              <Loader2 size={24} />
              <span>1. ODA AÇILIYOR...</span>
            </>
          ) : (
            <>
              <Play size={24} />
              <span>SUNUM UYGULAMASINI BAŞLAT</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
}