import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Smartphone } from 'lucide-react';

const KANAL_ONEK = 'kart-kasasi-oyla-2026';

export default function OylaMobil() {
  const [searchParams] = useSearchParams();
  const oturumKodu = (searchParams.get('s') || '').toUpperCase();

  const [aktifSoru, setAktifSoru] = useState(null);
  const [oylamaAktif, setOylamaAktif] = useState(false);
  const [oyVerilenSoruId, setOyVerilenSoruId] = useState(null);
  const [secilenKod, setSecilenKod] = useState(null);
  const [kazananKod, setKazananKod] = useState(null);

  useEffect(() => {
    if (!oturumKodu) return;

    // Yerel depolamadan ilk durumu oku
    try {
      const kayitli = localStorage.getItem(`oyla_state_${oturumKodu}`);
      if (kayitli) {
        const parsed = JSON.parse(kayitli);
        if (parsed.soru) {
          setAktifSoru(parsed.soru);
          setOylamaAktif(Boolean(parsed.oylamaAktif));
          setKazananKod(parsed.kazananKod || null);
        }
      }
    } catch (_) {}

    const channelName = `${KANAL_ONEK}-${oturumKodu}`;
    let bc;
    try {
      bc = new BroadcastChannel(channelName);
      bc.onmessage = (ev) => {
        const data = ev.data;
        if (data?.tip === 'SORU_YAYINLA' && data.soru) {
          setAktifSoru(data.soru);
          setOylamaAktif(Boolean(data.oylamaAktif));
          setKazananKod(null);
          if (data.oylamaAktif) {
            setOyVerilenSoruId(null);
            setSecilenKod(null);
          }
        } else if (data?.tip === 'OYLAMA_BITTI') {
          setOylamaAktif(false);
          setKazananKod(data.kazananKod || null);
        }
      };
    } catch (_) {}

    const es = new EventSource(`https://ntfy.sh/${channelName}-soru/sse`);
    es.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        const data = JSON.parse(parsed.message || '{}');
        if (data?.tip === 'SORU_YAYINLA' && data.soru) {
          setAktifSoru(data.soru);
          setOylamaAktif(Boolean(data.oylamaAktif));
          setKazananKod(null);
          if (data.oylamaAktif) {
            setOyVerilenSoruId(null);
            setSecilenKod(null);
          }
        } else if (data?.tip === 'OYLAMA_BITTI') {
          setOylamaAktif(false);
          setKazananKod(data.kazananKod || null);
        }
      } catch (_) {}
    };

    return () => {
      if (bc) bc.close();
      es.close();
    };
  }, [oturumKodu]);

  const oyGonder = (kod) => {
    if (!aktifSoru || oyVerilenSoruId === aktifSoru.id) return;

    setOyVerilenSoruId(aktifSoru.id);
    setSecilenKod(kod);

    const payload = {
      tip: 'OY_VER',
      oturum: oturumKodu,
      soruId: aktifSoru.id,
      kod
    };

    try {
      const bc = new BroadcastChannel(`${KANAL_ONEK}-${oturumKodu}`);
      bc.postMessage(payload);
      bc.close();
    } catch (_) {}

    fetch(`https://ntfy.sh/${KANAL_ONEK}-${oturumKodu}-oy`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }).catch(() => {});
  };

  const buSoruyaOyVerildi = aktifSoru && oyVerilenSoruId === aktifSoru.id;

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
            CANLI OYLAMA
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
            Oturum: {oturumKodu || 'YOK'}
          </span>
        </div>

        {!aktifSoru ? (
          <div style={{ textAlign: 'center', padding: '1.5rem 0', color: 'var(--text-secondary)' }}>
            Sunum ekranında aktif soru bekleniyor...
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
                    disabled={buSoruyaOyVerildi}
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
                      cursor: buSoruyaOyVerildi ? 'default' : 'pointer'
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
                ? `Oyunuz kaydedildi (${secilenKod}). Sonraki soruya geçildiğinde ekran otomatik güncellenir.`
                : oylamaAktif
                ? '15 saniye içinde şıkkınızı seçin!'
                : 'Şıkkınızı seçebilirsiniz.'}
            </div>
          </>
        )}
      </div>
    </div>
  );
}