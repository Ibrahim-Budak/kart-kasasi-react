export const ODA_SORU_HAVUZU = {
  oda1: [
    {
      id: 'o1-s1',
      odaNo: 1,
      soruNo: 1,
      baslik: 'Oda 1 – 1. Çark Sorusu',
      soru: 'Bileşene dışarıdan veri aktaran React yapısının tekil adı nedir? (Cevabın harf sayısı = 1. çark)',
      dogruCevap: 'PROP',
      hedefDeger: 4,
      siklar: [
        { kod: 'A', metin: 'PROP' },
        { kod: 'B', metin: 'EFFECT' }
      ]
    },
    {
      id: 'o1-s2',
      odaNo: 1,
      soruNo: 2,
      baslik: 'Oda 1 – 2. Çark Sorusu',
      soru: '.map() ile liste render ederken her elemana verilen benzersiz kimlik prop’u nedir? (Cevabın harf sayısı = 2. çark)',
      dogruCevap: 'KEY',
      hedefDeger: 3,
      siklar: [
        { kod: 'A', metin: 'INDEX' },
        { kod: 'B', metin: 'KEY' }
      ]
    },
    {
      id: 'o1-s3',
      odaNo: 1,
      soruNo: 3,
      baslik: 'Oda 1 – 3. Çark Sorusu',
      soru: 'Bileşen içindeki değişen veriyi tutan temel React hook kavramı hangisidir? (Cevabın harf sayısı = 3. çark)',
      dogruCevap: 'STATE',
      hedefDeger: 5,
      siklar: [
        { kod: 'A', metin: 'STATE' },
        { kod: 'B', metin: 'PROP' }
      ]
    }
  ],
  oda2: [
    {
      id: 'o2-s1',
      odaNo: 2,
      soruNo: 1,
      baslik: 'Oda 2 – 1. Terminal Sorusu',
      soru: 'Form değerini React state üzerinden yöneten form yaklaşımının İngilizce terimi nedir?',
      dogruCevap: 'CONTROLLED',
      siklar: [
        { kod: 'A', metin: 'CONTROLLED' },
        { kod: 'B', metin: 'UNCONTROLLED' }
      ]
    },
    {
      id: 'o2-s2',
      odaNo: 2,
      soruNo: 2,
      baslik: 'Oda 2 – 2. Terminal Sorusu',
      soru: 'useEffect içinde başlatılan zamanlayıcıyı temizlemek için döndürülen fonksiyonun adı nedir?',
      dogruCevap: 'CLEANUP',
      siklar: [
        { kod: 'A', metin: 'MOUNT' },
        { kod: 'B', metin: 'CLEANUP' }
      ]
    },
    {
      id: 'o2-s3',
      odaNo: 2,
      soruNo: 3,
      baslik: 'Oda 2 – 3. Terminal Sorusu',
      soru: 'HMR ile hızlı geliştirme ve üretim build’i sağlayan modern derleme aracı hangisidir?',
      dogruCevap: 'VITE',
      siklar: [
        { kod: 'A', metin: 'VITE' },
        { kod: 'B', metin: 'BABEL' }
      ]
    }
  ],
  oda3: [
    {
      id: 'o3-s1',
      odaNo: 3,
      soruNo: 1,
      baslik: 'Oda 3 – 1. Dişli Sorusu',
      soru: 'Prop drilling yapmadan global veriyi paylaşan hook hangisidir?',
      dogruCevap: 'USECONTEXT',
      hedefAci: 90,
      siklar: [
        { kod: 'A', metin: 'USECONTEXT' },
        { kod: 'B', metin: 'USEREF' }
      ]
    },
    {
      id: 'o3-s2',
      odaNo: 3,
      soruNo: 2,
      baslik: 'Oda 3 – 2. Dişli Sorusu',
      soru: 'Sayfa yenilenmeden rotalar arası geçiş sağlayan yönlendirme yapısı nedir?',
      dogruCevap: 'ROUTER',
      hedefAci: 180,
      siklar: [
        { kod: 'A', metin: 'REDUX' },
        { kod: 'B', metin: 'ROUTER' }
      ]
    },
    {
      id: 'o3-s3',
      odaNo: 3,
      soruNo: 3,
      baslik: 'Oda 3 – 3. Dişli Sorusu',
      soru: 'Kasa kilidine giden yolda en üst yetki seviyesi hangisidir?',
      dogruCevap: 'ADMIN',
      hedefAci: 270,
      siklar: [
        { kod: 'A', metin: 'ADMIN' },
        { kod: 'B', metin: 'MISAFIR' }
      ]
    }
  ],
  oda4: [
    {
      id: 'o4-s1',
      odaNo: 4,
      soruNo: 1,
      baslik: 'Oda 4 – Modül 01 Sorusu',
      soru: 'Bileşenleri parçalayıp farklı verilerle tekrar kullanmak hangi tasarım ilkesidir?',
      dogruCevap: 'YENIDEN KULLANILABILIRLIK',
      siklar: [
        { kod: 'A', metin: 'YENIDEN KULLANILABILIRLIK' },
        { kod: 'B', metin: 'MONOLITIK KODLAMA' }
      ]
    },
    {
      id: 'o4-s2',
      odaNo: 4,
      soruNo: 2,
      baslik: 'Oda 4 – Modül 02 Sorusu',
      soru: 'Dizideki her elemanı bileşene dönüştürmek için kullanılan dizi metodu hangisidir?',
      dogruCevap: 'MAP',
      siklar: [
        { kod: 'A', metin: 'FILTER' },
        { kod: 'B', metin: 'MAP' }
      ]
    },
    {
      id: 'o4-s3',
      odaNo: 4,
      soruNo: 3,
      baslik: 'Oda 4 – Modül 03 Sorusu',
      soru: 'İstemci taraflı URL rotalarını sayfa yenilemeden yöneten kütüphane nedir?',
      dogruCevap: 'REACT ROUTER',
      siklar: [
        { kod: 'A', metin: 'REACT ROUTER' },
        { kod: 'B', metin: 'AXIOS' }
      ]
    },
    {
      id: 'o4-s4',
      odaNo: 4,
      soruNo: 4,
      baslik: 'Oda 4 – Modül 04 Sorusu',
      soru: 'Geliştirme sırasında sayfayı yenilemeden modül güncelleyen Vite özelliği nedir?',
      dogruCevap: 'HMR',
      siklar: [
        { kod: 'A', metin: 'SSR' },
        { kod: 'B', metin: 'HMR' }
      ]
    }
  ]
};