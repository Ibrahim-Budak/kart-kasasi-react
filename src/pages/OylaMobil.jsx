import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Smartphone } from 'lucide-react';
import { SABIT_OTURUM_KODU } from '../context/OyunContext';
import {
  dinle,
  baglantiDinle,
  merhabaDe,
  oyGonder as kanalOyGonder,
  kanalYapilandirildi
} from '../utils/canliKanal';

function cihazIdAl() {
  try {
    let id = localStorage.getItem('oyla_cihaz_id');
    if (!id) {
      id = Math.random().toString(36).slice(2) + Date.now().toString(36);
      localStorage.setItem('oyla_cihaz_id', id);
    }
    return id;
  } catch (_) {
    return Math.random().toString(36).slice(2);
  }
}

export default function OylaMobil() {
  const [searchParams] = useSearchParams();
  const oturumKodu = (searchParams.get('s') || SABIT_OTURUM_KODU).toUpperCase();

  const [aktifSoru, setAktifSoru] = useState(null);
  const [oylamaAktif, setOylamaAktif] = useState(false);
  const [oyVerilenSoruId, setOyVerilenSoruId] = useState(null);
  const [secilenKod, setSecilenKod] = useState(null);
  const [kazananKod, setKazananKod] = useState(null);
  const [baglanti, setBaglanti] = useState('BAGLANIYOR');

  const cihazId = useRef(cihazIdAl());
  const oncekiSoruId = useRef(null);
  const oncekiAktif = useRef(false);

  useEffect(() => {
    if (!kanalYapilandirildi) return undefined;

    const veriyiIsle = (data) => {
      if (!data?.soru) return;
      const yeniAktif = Boolean(data.oylamaAktif);

      // Yeni soru ya da yeni oylama turu başladıysa önceki oyu sıfırla
      if (oncekiSoruId.current !== data.soru.id || (yeniAktif && !oncekiAktif.current)) {
        setOyVerilenSoruId(null);
        setSecilenKod(null);
      }
      oncekiSoruId.current = data.soru.id;
      oncekiAktif.current = yeniAktif;

      setAktifSoru(data.soru);
      setOylamaAktif(yeniAktif);
      setKazananKod(data.tip === 'OYLAMA_BITTI' ? data.kazananKod || null : null);
    };

    const kapatDurum = dinle('durum', veriyiIsle);
    const kapatBaglanti = baglantiDinle((durum) => {
      setBaglanti(durum);
      // Bağlanır bağlanmaz sunum ekranından güncel soruyu iste
      if (durum === 'BAGLI') merhabaDe();
    });

    // Sunum ekranı o an kapalı/yavaşsa tekrar sor
    const tekrar = setInterval(() => {
      if (!oncekiSoruId.current) merhabaDe();
    }, 3000);

    return () => {
      clearInterval(tekrar);
      kapatDurum();
      kapatBaglanti();
    };
  }, [oturumKodu]);

  const oyGonder = (kod) => {
    if (!aktifSoru || !oylamaAktif || oyVerilenSoruId === aktifSoru.id) return;

    setOyVerilenSoruId(aktifSoru.id);
    setSecilenKod(kod);

    kanalOyGonder({
      tip: 'OY_VER',
      oturum: oturumKodu,
      soruId: aktifSoru.id,
      kod,
      cihaz: cihazId.current
    });
  };

  const buSoruyaOyVerildi = Boolean(aktifSoru && oyVerilenSoruId === aktifSoru.id);
  const butonKilitli = buSoruyaOyVerildi || !oylamaAktif;

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#080d16',
        color: '#f8fafc',
        padding: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'var(--font-mono)'
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '460px',
          background: '#111b2b',
          border: '2px solid var(--accent-cyan)',
          borderRadius: '16px',
          padding: '1.5rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem'
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            paddingBottom: '0.75rem'
          }}
        >
          <span style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
            <Smartphone size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
            CANLI SORU EKRANI
          </span>
          <span
            style={{
              fontSize: '0.78rem',
              color: baglanti === 'BAGLI' ? 'var(--status-success)' : 'var(--text-secondary)'
            }}
          >
            ● {baglanti === 'BAGLI' ? 'Bağlı' : baglanti === 'HATA' ? 'Bağlantı yok' : 'Bağlanıyor'}
          </span>
        </div>

        {!kanalYapilandirildi ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0', color: 'var(--status-danger, #ff5252)' }}>
            Canlı bağlantı ayarı eksik (VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY).
          </div>
        ) : !aktifSoru ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0', color: 'var(--text-secondary)' }}>
            İlk sorunun açılması bekleniyor...
          </div>
        ) : (
          <>
            <div>
              <div style={{ fontSize: '0.82rem', color: 'var(--accent-cyan)', marginBottom: '0.35rem' }}>
                {aktifSoru.baslik}
              </div>
              <div style={{ fontSize: '1rem', lineHeight: 1.5, fontFamily: 'var(--font-sans)' }}>
                {aktifSoru.soru}
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {aktifSoru.siklar.map((sik) => {
                const secildi = secilenKod === sik.kod;
                const kazandi = kazananKod === sik.kod;
                return (
                  <button
                    key={sik.kod}
                    type="button"
                    disabled={butonKilitli}
                    onClick={() => oyGonder(sik.kod)}
                    style={{
                      padding: '1.1rem',
                      borderRadius: '12px',
                      border: `2px solid ${
                        kazandi || secildi ? 'var(--status-success)' : 'var(--accent-blue)'
                      }`,
                      background:
                        kazandi || secildi
                          ? 'rgba(0, 230, 118, 0.2)'
                          : 'rgba(0, 168, 255, 0.14)',
                      color: '#fff',
                      fontSize: '1.1rem',
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: butonKilitli ? 'default' : 'pointer',
                      opacity: !oylamaAktif && !buSoruyaOyVerildi && !kazananKod ? 0.6 : 1
                    }}
                  >
                    <span>
                      {sik.kod}) {sik.metin}
                    </span>
                    {(secildi || kazandi) && (
                      <CheckCircle2 size={20} color="var(--status-success)" />
                    )}
                  </button>
                );
              })}
            </div>

            <div style={{ textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              {buSoruyaOyVerildi
                ? `Oyunuz alındı (${secilenKod}). Sıradaki soruya geçildiğinde şıklar otomatik değişir.`
                : oylamaAktif
                  ? 'A veya B şıkkına dokunarak oy verin.'
                  : kazananKod
                    ? `Oylama bitti. Seçilen şık: ${kazananKod}`
                    : 'Oylamanın başlaması bekleniyor...'}
            </div>
          </>
        )}
      </div>
    </div>
  );
}