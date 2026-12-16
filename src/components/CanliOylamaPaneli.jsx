import React, { useState, useEffect, useRef } from 'react';
import { QrCode, Play, RotateCcw, Users, CheckCircle2, Clock } from 'lucide-react';
import { soundEngine } from '../utils/soundEngine';

const KANAL_ONEK = 'kart-kasasi-oyla-2026';

export default function CanliOylamaPaneli({
  aktifSoru,
  tamamlandi = false,
  onSureBittiSecim
}) {
  const [oturumKodu] = useState(() => {
    const kayitli = sessionStorage.getItem('oyla_oturum');
    if (kayitli) return kayitli;
    const yeni = Math.random().toString(36).substring(2, 7).toUpperCase();
    sessionStorage.setItem('oyla_oturum', yeni);
    return yeni;
  });

  const [oylar, setOylar] = useState({ A: 0, B: 0 });
  const [oylamaAktif, setOylamaAktif] = useState(false);
  const [kalanSn, setKalanSn] = useState(15);
  const [kazananKod, setKazananKod] = useState(null);
  const [qrBuyuk, setQrBuyuk] = useState(false);
  const oylarRef = useRef({ A: 0, B: 0 });

  useEffect(() => {
    oylarRef.current = oylar;
  }, [oylar]);

  const oylaUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/oyla?s=${oturumKodu}`
      : `/oyla?s=${oturumKodu}`;

  const qrGorselUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
    oylaUrl
  )}`;

  // Aktif soru değiştiğinde oylamayı sıfırla ve telefonlara yeni soruyu yayınla
  useEffect(() => {
    setOylar({ A: 0, B: 0 });
    oylarRef.current = { A: 0, B: 0 };
    setOylamaAktif(false);
    setKalanSn(15);
    setKazananKod(null);

    if (!aktifSoru) return;

    const payload = {
      tip: 'SORU_YAYINLA',
      oturum: oturumKodu,
      soru: aktifSoru,
      oylamaAktif: false,
      kalanSn: 15,
      zaman: Date.now()
    };

    try {
      localStorage.setItem(`oyla_state_${oturumKodu}`, JSON.stringify(payload));
      const bc = new BroadcastChannel(`${KANAL_ONEK}-${oturumKodu}`);
      bc.postMessage(payload);
      bc.close();
    } catch (_) {}

    fetch(`https://ntfy.sh/${KANAL_ONEK}-${oturumKodu}-soru`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }).catch(() => {});
  }, [aktifSoru, oturumKodu]);

  // Telefonlardan gelen oyları dinle (hem yerel sekme/cihaz hem uzak telefonlar)
  useEffect(() => {
    const channelName = `${KANAL_ONEK}-${oturumKodu}`;
    let bc;
    try {
      bc = new BroadcastChannel(channelName);
      bc.onmessage = (ev) => {
        if (ev.data?.tip === 'OY_VER' && (ev.data.kod === 'A' || ev.data.kod === 'B')) {
          setOylar((prev) => ({
            ...prev,
            [ev.data.kod]: prev[ev.data.kod] + 1
          }));
        }
      };
    } catch (_) {}

    const es = new EventSource(`https://ntfy.sh/${channelName}-oy/sse`);
    es.onmessage = (event) => {
      try {
        const parsed = JSON.parse(event.data);
        const icerik = JSON.parse(parsed.message || '{}');
        if (icerik.tip === 'OY_VER' && (icerik.kod === 'A' || icerik.kod === 'B')) {
          setOylar((prev) => ({
            ...prev,
            [icerik.kod]: prev[icerik.kod] + 1
          }));
        }
      } catch (_) {}
    };

    return () => {
      if (bc) bc.close();
      es.close();
    };
  }, [oturumKodu]);

  // 15 saniyelik oylama sayacı
  useEffect(() => {
    if (!oylamaAktif || !aktifSoru) return;

    const timer = setInterval(() => {
      setKalanSn((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setOylamaAktif(false);

          const mevcutOylar = oylarRef.current;
          const dogruSik = aktifSoru.siklar.find(
            (s) => s.metin.toUpperCase() === aktifSoru.dogruCevap.toUpperCase()
          );

          let secilenKod = 'A';
          if (mevcutOylar.A > mevcutOylar.B) {
            secilenKod = 'A';
          } else if (mevcutOylar.B > mevcutOylar.A) {
            secilenKod = 'B';
          } else {
            secilenKod = dogruSik ? dogruSik.kod : 'A';
          }

          setKazananKod(secilenKod);
          const secilenSik = aktifSoru.siklar.find((s) => s.kod === secilenKod);

          // Telefonlara oylamanın bittiğini bildir
          const bitisPayload = {
            tip: 'OYLAMA_BITTI',
            oturum: oturumKodu,
            soru: aktifSoru,
            oylamaAktif: false,
            kazananKod: secilenKod
          };
          try {
            localStorage.setItem(`oyla_state_${oturumKodu}`, JSON.stringify(bitisPayload));
          } catch (_) {}
          fetch(`https://ntfy.sh/${KANAL_ONEK}-${oturumKodu}-soru`, {
            method: 'POST',
            body: JSON.stringify(bitisPayload)
          }).catch(() => {});

          if (secilenSik && onSureBittiSecim) {
            onSureBittiSecim(secilenSik.metin);
          }

          return 0;
        }
        soundEngine.geriSayimSesi();
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [oylamaAktif, aktifSoru, oturumKodu, onSureBittiSecim]);

  const oylamayiBaslat = () => {
    if (!aktifSoru) return;
    setOylar({ A: 0, B: 0 });
    oylarRef.current = { A: 0, B: 0 };
    setKazananKod(null);
    setKalanSn(15);
    setOylamaAktif(true);
    soundEngine.sistemBaslat();

    const payload = {
      tip: 'SORU_YAYINLA',
      oturum: oturumKodu,
      soru: aktifSoru,
      oylamaAktif: true,
      kalanSn: 15,
      zaman: Date.now()
    };

    try {
      localStorage.setItem(`oyla_state_${oturumKodu}`, JSON.stringify(payload));
      const bc = new BroadcastChannel(`${KANAL_ONEK}-${oturumKodu}`);
      bc.postMessage(payload);
      bc.close();
    } catch (_) {}

    fetch(`https://ntfy.sh/${KANAL_ONEK}-${oturumKodu}-soru`, {
      method: 'POST',
      body: JSON.stringify(payload)
    }).catch(() => {});
  };

  if (tamamlandi || !aktifSoru) {
    return (
      <div
        style={{
          marginTop: '1.25rem',
          padding: '1rem',
          borderRadius: '10px',
          background: 'rgba(0, 230, 118, 0.1)',
          border: '1px solid var(--status-success)',
          fontFamily: 'var(--font-mono)',
          color: 'var(--status-success)',
          fontSize: '0.92rem'
        }}
      >
        ✓ Bu odadaki tüm sorular oylandı ve tamamlandı.
      </div>
    );
  }

  const toplamOy = oylar.A + oylar.B;

  return (
    <div
      style={{
        marginTop: '1.25rem',
        padding: '1.1rem',
        borderRadius: '12px',
        background: 'rgba(6, 11, 20, 0.9)',
        border: '1px solid var(--border-glow)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.9rem'
      }}
    >
      {/* Üst Başlık ve QR Kodu */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap'
        }}
      >
        <div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              color: 'var(--accent-cyan)',
              fontWeight: 700
            }}
          >
            CANLI SINIF OYLAMASI // {aktifSoru.baslik}
          </div>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--text-secondary)',
              marginTop: '0.2rem'
            }}
          >
            Oturum Kodu: <strong style={{ color: '#fff' }}>{oturumKodu}</strong> •{' '}
            <Users size={13} style={{ verticalAlign: 'middle' }} /> Toplam Oy: {toplamOy}
          </div>
        </div>

        <button
          type="button"
          className="btn btn-kucuk"
          onClick={() => setQrBuyuk((prev) => !prev)}
          title="Telefonla okutmak için QR kodu büyüt"
        >
          <QrCode size={16} />
          <span>{qrBuyuk ? 'QR GİZLE' : 'QR GÖSTER'}</span>
        </button>
      </div>

      {/* Büyütülebilir QR Alanı */}
      {qrBuyuk && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.85rem',
            borderRadius: '10px',
            background: '#0d1626',
            border: '1px solid var(--accent-cyan)',
            flexWrap: 'wrap'
          }}
        >
          <img
            src={qrGorselUrl}
            alt="Canlı Oylama QR Kodu"
            style={{
              width: '130px',
              height: '130px',
              borderRadius: '8px',
              background: '#fff',
              padding: '6px'
            }}
          />
          <div
            style={{
              flex: 1,
              minWidth: '180px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.82rem',
              lineHeight: 1.5,
              color: '#cbd5e1'
            }}
          >
            <div style={{ color: 'var(--accent-cyan)', fontWeight: 700 }}>
              TELEFONLA OKUTUN:
            </div>
            <div>QR kodu okuttuğunuzda telefonunuzda bu sorunun A ve B şıkları açılır.</div>
            <div style={{ color: 'var(--text-secondary)', marginTop: '0.3rem', wordBreak: 'break-all' }}>
              {oylaUrl}
            </div>
          </div>
        </div>
      )}

      {/* 2 Şık (A ve B) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {aktifSoru.siklar.map((sik) => {
          const oySayisi = oylar[sik.kod] || 0;
          const yuzde = toplamOy > 0 ? Math.round((oySayisi / toplamOy) * 100) : 0;
          const kazananMi = kazananKod === sik.kod;

          return (
            <div
              key={sik.kod}
              onClick={() => {
                if (!oylamaAktif && onSureBittiSecim) {
                  setKazananKod(sik.kod);
                  onSureBittiSecim(sik.metin);
                }
              }}
              style={{
                cursor: oylamaAktif ? 'default' : 'pointer',
                padding: '0.75rem 0.95rem',
                borderRadius: '8px',
                border: `2px solid ${
                  kazananMi ? 'var(--status-success)' : 'rgba(0, 168, 255, 0.35)'
                }`,
                background: kazananMi
                  ? 'rgba(0, 230, 118, 0.18)'
                  : 'rgba(17, 27, 43, 0.85)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '0.75rem',
                transition: 'all 0.25s ease'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.95rem',
                  color: kazananMi ? 'var(--status-success)' : '#f8fafc'
                }}
              >
                <span
                  style={{
                    padding: '0.2rem 0.55rem',
                    borderRadius: '5px',
                    background: kazananMi
                      ? 'var(--status-success)'
                      : 'rgba(0, 240, 255, 0.15)',
                    color: kazananMi ? '#040810' : 'var(--accent-cyan)'
                  }}
                >
                  {sik.kod}
                </span>
                <span>{sik.metin}</span>
                {kazananMi && <CheckCircle2 size={18} color="var(--status-success)" />}
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: kazananMi ? 'var(--status-success)' : 'var(--accent-cyan)'
                }}
              >
                {oySayisi} oy (%{yuzde})
              </div>
            </div>
          );
        })}
      </div>

      {/* 15 Saniyelik Oylama Kontrol Satırı */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap'
        }}
      >
        <button
          type="button"
          className="btn btn-kucuk btn-basari"
          onClick={oylamayiBaslat}
          disabled={oylamaAktif}
        >
          {oylamaAktif ? (
            <>
              <Clock size={15} />
              <span>OYLAMA SÜRÜYOR: {kalanSn} SN</span>
            </>
          ) : kazananKod ? (
            <>
              <RotateCcw size={15} />
              <span>15 SN TEKRAR OYLA</span>
            </>
          ) : (
            <>
              <Play size={15} />
              <span>15 SN OYLAMA BAŞLAT</span>
            </>
          )}
        </button>

        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            color: 'var(--text-secondary)'
          }}
        >
          {oylamaAktif
            ? 'Telefonlardan oy bekleniyor...'
            : '15 sn bitince en çok oy alan şık yeşil yanar.'}
        </span>
      </div>
    </div>
  );
}