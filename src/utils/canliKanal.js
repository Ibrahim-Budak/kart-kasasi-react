import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const KANAL_ADI = 'kart-kasasi-oyla-2026';
export const kanalYapilandirildi = Boolean(SUPABASE_URL && SUPABASE_KEY);

const OLAYLAR = ['durum', 'merhaba', 'oy'];

let kanal = null;
let sonDurum = null; // Sadece sunucu (sunum) ekranında dolar
const dinleyiciler = { durum: new Set(), merhaba: new Set(), oy: new Set() };
const baglantiDinleyicileri = new Set();
let baglantiDurumu = 'BAGLANIYOR';

function gonder(event, payload) {
  if (!kanal) return;
  kanal.send({ type: 'broadcast', event, payload }).catch(() => {});
}

export function kanaliBaslat() {
  if (kanal || !kanalYapilandirildi) return;

  const client = createClient(SUPABASE_URL, SUPABASE_KEY, {
    realtime: { params: { eventsPerSecond: 20 } }
  });
  kanal = client.channel(KANAL_ADI, { config: { broadcast: { self: false } } });

  OLAYLAR.forEach((olay) => {
    kanal.on('broadcast', { event: olay }, ({ payload }) => {
      // Yeni bağlanan telefon "merhaba" der, sunum ekranı güncel soruyu geri yollar
      if (olay === 'merhaba' && sonDurum) gonder('durum', sonDurum);
      dinleyiciler[olay].forEach((fn) => fn(payload));
    });
  });

  kanal.subscribe((status) => {
    baglantiDurumu = status === 'SUBSCRIBED' ? 'BAGLI' : status === 'CONNECTING' ? 'BAGLANIYOR' : 'HATA';
    baglantiDinleyicileri.forEach((fn) => fn(baglantiDurumu));
    if (status === 'SUBSCRIBED' && sonDurum) gonder('durum', sonDurum);
  });
}

export function dinle(olay, fn) {
  kanaliBaslat();
  dinleyiciler[olay].add(fn);
  return () => dinleyiciler[olay].delete(fn);
}

export function baglantiDinle(fn) {
  kanaliBaslat();
  baglantiDinleyicileri.add(fn);
  fn(baglantiDurumu);
  return () => baglantiDinleyicileri.delete(fn);
}

export function durumYayinla(payload) {
  sonDurum = payload;
  kanaliBaslat();
  gonder('durum', payload);
}

export function merhabaDe() {
  gonder('merhaba', {});
}

export function oyGonder(payload) {
  gonder('oy', payload);
}
