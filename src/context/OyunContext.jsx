import React, { createContext, useContext, useState, useEffect } from 'react';
import { soundEngine } from '../utils/soundEngine';
import { useYetki } from './YetkiContext';

const OyunContext = createContext(null);

export const BASLANGIC_CARKLAR = [0, 0, 0];
export const HEDEF_CARKLAR = [4, 3, 5];

export function OyunProvider({ children }) {
  const { yetkiAyarla } = useYetki();

  const [oyunBasladi, setOyunBasladi] = useState(false);
  const [sesAcik, setSesAcik] = useState(true);

  const [oda1Tamam, setOda1Tamam] = useState(false);
  const [oda2Tamam, setOda2Tamam] = useState(false);
  const [oda3Tamam, setOda3Tamam] = useState(false);
  const [oda4Tamam, setOda4Tamam] = useState(false);
  const [kasaTamam, setKasaTamam] = useState(false);

  const [carkDegerleri, setCarkDegerleri] = useState(BASLANGIC_CARKLAR);

  const [terminalSifreCozuldu, setTerminalSifreCozuldu] = useState(false);
  const [geriSayimAktif, setGeriSayimAktif] = useState(false);
  const [kalanSaniye, setKalanSaniye] = useState(5);

  const [bulunanKart, setBulunanKart] = useState(null);

  const [toplananIpuclari, setToplananIpuclari] = useState([]);
  const [ipucuModaliAcik, setIpucuModaliAcik] = useState(false);
  const [egitmenPaneliAcik, setEgitmenPaneliAcik] = useState(false);

  useEffect(() => {
    soundEngine.setEnabled(sesAcik);
  }, [sesAcik]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key === 'E' || e.key === 'e')) {
        e.preventDefault();
        setEgitmenPaneliAcik((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const ipucuEkle = (yeniIpucu) => {
    setToplananIpuclari((prev) => {
      if (prev.some((item) => item.id === yeniIpucu.id)) return prev;
      return [...prev, yeniIpucu];
    });
  };

  const oyunuBaslat = () => {
    soundEngine.sistemBaslat();
    setOyunBasladi(true);
    ipucuEkle({
      id: 'ipucu-hikaye',
      oda: 'Senaryo',
      metin: 'Hocanın seçtiği iskambil kartı kasada saklı. 4 odayı tamamlayıp kasaya ulaşın ve kartı şifre olarak girip çıkarın.'
    });
  };

  const oyunuSifirla = () => {
    setOyunBasladi(false);
    setOda1Tamam(false);
    setOda2Tamam(false);
    setOda3Tamam(false);
    setOda4Tamam(false);
    setKasaTamam(false);
    setCarkDegerleri(BASLANGIC_CARKLAR);
    setTerminalSifreCozuldu(false);
    setGeriSayimAktif(false);
    setKalanSaniye(5);
    setBulunanKart(null);
    setToplananIpuclari([]);
    yetkiAyarla('Misafir');
  };

  return (
    <OyunContext.Provider
      value={{
        oyunBasladi,
        setOyunBasladi,
        sesAcik,
        setSesAcik,
        oda1Tamam,
        setOda1Tamam,
        oda2Tamam,
        setOda2Tamam,
        oda3Tamam,
        setOda3Tamam,
        oda4Tamam,
        setOda4Tamam,
        kasaTamam,
        setKasaTamam,
        carkDegerleri,
        setCarkDegerleri,
        terminalSifreCozuldu,
        setTerminalSifreCozuldu,
        geriSayimAktif,
        setGeriSayimAktif,
        kalanSaniye,
        setKalanSaniye,
        bulunanKart,
        setBulunanKart,
        toplananIpuclari,
        ipucuEkle,
        ipucuModaliAcik,
        setIpucuModaliAcik,
        egitmenPaneliAcik,
        setEgitmenPaneliAcik,
        oyunuBaslat,
        oyunuSifirla
      }}
    >
      {children}
    </OyunContext.Provider>
  );
}

export function useOyun() {
  const context = useContext(OyunContext);
  if (!context) {
    throw new Error('useOyun, OyunProvider içinde kullanılmalıdır.');
  }
  return context;
}