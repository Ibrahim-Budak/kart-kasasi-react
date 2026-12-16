import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import OdaLayout from '../components/OdaLayout';
import Terminal from '../components/Terminal';
import GeriSayim from '../components/GeriSayim';
import IpucuListesi from '../components/IpucuListesi';
import CanliOylamaPaneli from '../components/CanliOylamaPaneli';
import { useOyun } from '../context/OyunContext';
import { ODA_SORU_HAVUZU } from '../utils/soruHavuzu';

export default function Oda2() {
  const navigate = useNavigate();
  const {
    terminalSifreCozuldu,
    setTerminalSifreCozuldu,
    geriSayimAktif,
    setGeriSayimAktif,
    kalanSaniye,
    setKalanSaniye,
    setOda2Tamam,
    ipucuEkle
  } = useOyun();

  const sorular = ODA_SORU_HAVUZU.oda2;
  const [aktifSoruIndex, setAktifSoruIndex] = useState(0);
  const [hariciGonderim, setHariciGonderim] = useState(null);

  useEffect(() => {
    sorular.forEach((s) =>
      ipucuEkle({ id: s.id, oda: `Oda 2 - Soru ${s.soruNo}`, metin: s.soru })
    );
  }, []);

  const handleTumSorularDogru = () => {
    setTerminalSifreCozuldu(true);
    setOda2Tamam(true);
    setKalanSaniye(5);
    setGeriSayimAktif(true);
  };

  const handleGeriSayimTamamlandi = useCallback(() => {
    setGeriSayimAktif(false);
    navigate('/oda-3');
  }, [navigate, setGeriSayimAktif]);

  const handleOylamaSonucu = (secilenMetin) => {
    setHariciGonderim({ metin: secilenMetin, ts: Date.now() });
  };

  return (
    <OdaLayout
      odaEtiketi="ODA 02 / 04 // SIRALI TERMİNAL SORULARI"
      baslik="ODA 2 – ZAMANLI TERMİNAL"
      reactKonusu="Controlled Forms, useEffect & Cleanup, Vite HMR & Production Build"
    >
      <div className="panel-kutu" style={{ gap: '1.5rem' }}>
        <Terminal
          sorular={sorular}
          aktifSoruIndex={aktifSoruIndex}
          setAktifSoruIndex={setAktifSoruIndex}
          hariciGonderim={hariciGonderim}
          sifreCozuldu={terminalSifreCozuldu}
          onTumSorularDogru={handleTumSorularDogru}
        />

        <GeriSayim
          aktif={geriSayimAktif}
          kalanSaniye={kalanSaniye}
          setKalanSaniye={setKalanSaniye}
          onTamamlandi={handleGeriSayimTamamlandi}
        />
      </div>

      <div className="panel-kutu">
        <IpucuListesi
          baslik="ODA 2 SORULARI"
          ipuclari={sorular.map((s) => ({ id: s.id, metin: `Soru ${s.soruNo}: ${s.soru}` }))}
        />

        <CanliOylamaPaneli
          aktifSoru={terminalSifreCozuldu ? null : sorular[aktifSoruIndex]}
          tamamlandi={terminalSifreCozuldu}
          onSureBittiSecim={handleOylamaSonucu}
        />
      </div>
    </OdaLayout>
  );
}