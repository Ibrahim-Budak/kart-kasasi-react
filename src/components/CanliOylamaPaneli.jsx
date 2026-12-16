import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Users, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { useOyun } from '../context/OyunContext';
import { dinle } from '../utils/canliKanal';
import { soundEngine } from '../utils/soundEngine';

export default function CanliOylamaPaneli({ aktifSoru, tamamlandi = false }) {
  const { setAktifCanliSoru, setCanliOylamaDurumu, soruyuTelefonlaraYayinla } = useOyun();

  const [oylar, setOylar] = useState({ A: 0, B: 0 });
  const [oylamaAktif, setOylamaAktif] = useState(false);
  const [kalanSn, setKalanSn] = useState(15);
  const [kazananKod, setKazananKod] = useState(null);
  const oylarRef = useRef({ A: 0, B: 0 });
  const oyHaritasiRef = useRef({}); // cihazId -> şık (her telefon en fazla 1 oy)
  const oylamaAktifRef = useRef(false);
  const soruIdRef = useRef(null);

  useEffect(() => {
    oylarRef.current = oylar;
  }, [oylar]);

  useEffect(() => {
    oylamaAktifRef.current = oylamaAktif;
  }, [oylamaAktif]);

  useEffect(() => {
    soruIdRef.current = aktifSoru?.id || null;
  }, [aktifSoru]);

  // Soru değiştiğinde oylamayı sıfırla ve telefonlara yeni soruyu gönder
  useEffect(() => {
    setOylar({ A: 0, B: 0 });
    oylarRef.current = { A: 0, B: 0 };
    oyHaritasiRef.current = {};
    setOylamaAktif(false);
    setKalanSn(15);
    setKazananKod(null);

    if (!aktifSoru) {
      setAktifCanliSoru(null);
      setCanliOylamaDurumu({ aktif: false, kazananKod: null });
      return;
    }

    setAktifCanliSoru(aktifSoru);
    setCanliOylamaDurumu({ aktif: false, kazananKod: null });
    soruyuTelefonlaraYayinla(aktifSoru, false, null);
  }, [aktifSoru, setAktifCanliSoru, setCanliOylamaDurumu, soruyuTelefonlaraYayinla]);

  // Telefonlardan gelen oyları dinle
  useEffect(() => {
    return dinle('oy', (icerik) => {
      if (!icerik || icerik.tip !== 'OY_VER') return;
      if (icerik.kod !== 'A' && icerik.kod !== 'B') return;
      if (!oylamaAktifRef.current || icerik.soruId !== soruIdRef.current) return;

      const cihaz = icerik.cihaz || Math.random().toString(36);
      oyHaritasiRef.current[cihaz] = icerik.kod;
      const harita = Object.values(oyHaritasiRef.current);
      setOylar({
        A: harita.filter((k) => k === 'A').length,
        B: harita.filter((k) => k === 'B').length
      });
    });
  }, []);

  // 15 saniyelik oylama sayacı
  useEffect(() => {
    if (!oylamaAktif || !aktifSoru) return;

    const timer = setInterval(() => {
      setKalanSn((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setOylamaAktif(false);

          // Sadece sonucu göster; odadaki mekanizmaya (çark, terminal vb.) dokunma.
          // Beraberlikte doğru cevabı kendiliğinden seçmiyoruz.
          const mevcutOylar = oylarRef.current;
          let sonucKod = 'ESIT';
          if (mevcutOylar.A > mevcutOylar.B) sonucKod = 'A';
          else if (mevcutOylar.B > mevcutOylar.A) sonucKod = 'B';

          setKazananKod(sonucKod);
          setCanliOylamaDurumu({ aktif: false, kazananKod: sonucKod });
          soruyuTelefonlaraYayinla(aktifSoru, false, sonucKod);

          return 0;
        }
        soundEngine.geriSayimSesi();
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [oylamaAktif, aktifSoru, setCanliOylamaDurumu, soruyuTelefonlaraYayinla]);

  const oylamayiBaslat = () => {
    if (!aktifSoru) return;
    setOylar({ A: 0, B: 0 });
    oylarRef.current = { A: 0, B: 0 };
    oyHaritasiRef.current = {};
    setKazananKod(null);
    setKalanSn(15);
    oylamaAktifRef.current = true;
    setOylamaAktif(true);
    setCanliOylamaDurumu({ aktif: true, kazananKod: null });
    soundEngine.sistemBaslat();
    soruyuTelefonlaraYayinla(aktifSoru, true, null);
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
        ✓ Bu odadaki sorular tamamlandı.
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
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '0.75rem',
          flexWrap: 'wrap'
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.84rem',
            color: 'var(--accent-cyan)',
            fontWeight: 700
          }}
        >
          {aktifSoru.baslik} • <Users size={14} style={{ verticalAlign: 'middle' }} /> {toplamOy} Oy
        </div>

        <button
          type="button"
          className="btn btn-kucuk btn-basari"
          onClick={oylamayiBaslat}
          disabled={oylamaAktif}
        >
          {oylamaAktif ? (
            <>
              <Clock size={15} />
              <span>OYLAMA: {kalanSn} SN</span>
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
      </div>

      {kazananKod === 'ESIT' && (
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.85rem',
            color: 'var(--accent-cyan)',
            textAlign: 'center'
          }}
        >
          Oylar eşit (ya da oy yok) — sonuca siz karar verin.
        </div>
      )}

      {/* Tıklanabilir Olmayan 2 Şık (Sadece Oylama Sonucunu Gösterir) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {aktifSoru.siklar.map((sik) => {
          const oySayisi = oylar[sik.kod] || 0;
          const yuzde = toplamOy > 0 ? Math.round((oySayisi / toplamOy) * 100) : 0;
          const seciliSonuc = kazananKod === sik.kod;
          const dogruMu =
            seciliSonuc && sik.metin.toUpperCase() === aktifSoru.dogruCevap.toUpperCase();
          const sonucRenk = dogruMu ? 'var(--status-success)' : '#ff5252';
          const sonucArka = dogruMu ? 'rgba(0, 230, 118, 0.18)' : 'rgba(255, 82, 82, 0.18)';

          return (
            <div
              key={sik.kod}
              style={{
                padding: '0.75rem 0.95rem',
                borderRadius: '8px',
                border: `2px solid ${
                  seciliSonuc ? sonucRenk : 'rgba(0, 168, 255, 0.3)'
                }`,
                background: seciliSonuc
                  ? sonucArka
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
                  color: seciliSonuc ? sonucRenk : '#f8fafc'
                }}
              >
                <span
                  style={{
                    padding: '0.2rem 0.55rem',
                    borderRadius: '5px',
                    background: seciliSonuc
                      ? sonucRenk
                      : 'rgba(0, 240, 255, 0.15)',
                    color: seciliSonuc ? '#040810' : 'var(--accent-cyan)'
                  }}
                >
                  {sik.kod}
                </span>
                <span>{sik.metin}</span>
                {seciliSonuc && (
                  <>
                    {dogruMu ? (
                      <CheckCircle2 size={18} color={sonucRenk} />
                    ) : (
                      <XCircle size={18} color={sonucRenk} />
                    )}
                    <span style={{ fontSize: '0.72rem', opacity: 0.9 }}>
                      EN ÇOK OY • {dogruMu ? 'DOĞRU' : 'YANLIŞ'}
                    </span>
                  </>
                )}
              </div>

              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: seciliSonuc ? sonucRenk : 'var(--accent-cyan)'
                }}
              >
                {oySayisi} oy (%{yuzde})
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}