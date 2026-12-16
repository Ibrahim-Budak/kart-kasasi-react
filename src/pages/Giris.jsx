import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Spade, Play, Loader2, QrCode } from 'lucide-react';
import { useOyun, SABIT_OTURUM_KODU } from '../context/OyunContext';

export default function Giris() {
  const navigate = useNavigate();
  const { oyunuBaslat } = useOyun();
  const [baslatiliyor, setBaslatiliyor] = useState(false);

  const oylaUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/oyla?s=${SABIT_OTURUM_KODU}`
      : `/oyla?s=${SABIT_OTURUM_KODU}`;

  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=160x160&data=${encodeURIComponent(
    oylaUrl
  )}`;

  const handleBaslat = () => {
    setBaslatiliyor(true);
    oyunuBaslat();
    setTimeout(() => {
      navigate('/oda-1');
    }, 650);
  };

  return (
    <section className="giris-sahne">
      <div className="giris-terminal-kutu anim-alarm">
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            marginBottom: '0.85rem'
          }}
        >
          <Spade size={58} color="var(--accent-cyan)" />
        </div>

        <h1
          className="sistem-hata-baslik"
          style={{
            color: 'var(--accent-cyan)',
            textShadow: '0 0 22px rgba(0, 240, 255, 0.55)'
          }}
        >
          SEÇİLEN KART KASADA
        </h1>

        <div className="hikaye-satirlari" style={{ marginBottom: '1.75rem' }}>
          <p>Derse başlamadan önce desteden bir iskambil kartı seçildi ve kasaya kilitlendi.</p>
          <p style={{ color: 'var(--accent-cyan)' }}>
            4 odayı tamamlayıp kasaya ulaşacağız ve seçilen kartı şifre olarak girip çıkaracağız.
          </p>
        </div>

        {/* Tek QR Kod Kutusu: Bir Kez Taratılır, Tüm Sorular Buradan İlerler */}
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1.15rem',
            padding: '0.9rem 1.25rem',
            borderRadius: '12px',
            background: 'rgba(17, 27, 43, 0.9)',
            border: '1px solid var(--accent-cyan)',
            marginBottom: '2rem',
            textAlign: 'left',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}
        >
          <img
            src={qrUrl}
            alt="Tek Seferlik Oylama QR Kodu"
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '8px',
              background: '#fff',
              padding: '5px'
            }}
          />
          <div style={{ maxWidth: '340px', fontFamily: 'var(--font-mono)', fontSize: '0.88rem' }}>
            <div style={{ color: 'var(--accent-cyan)', fontWeight: 700, marginBottom: '0.3rem' }}>
              <QrCode size={16} style={{ verticalAlign: 'middle', marginRight: '5px' }} />
              BİR KEZ OKUTUN – TÜM SORULAR BURADA
            </div>
            <div style={{ color: '#cbd5e1', lineHeight: 1.45 }}>
              Telefon kamerasıyla bu QR kodu bir kez okutun. Odalar ve sorular ilerledikçe
              telefonunuzdaki 2 şık otomatik güncellenecektir.
            </div>
          </div>
        </div>

        <div>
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
                <span>UYGULAMAYI BAŞLAT</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}