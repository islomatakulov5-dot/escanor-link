// KILLRUSH NFC sayfası — DÜZENLENECEK TEK DOSYA.
// Bağlantılar bilerek BOŞ: sahibi kendi profil adreslerini yazınca o düğme açılır. Boş düğme "yakında" görünür ve hiçbir yere gitmez.
// Örnek ya da tahmini adres yazılmadı. Karakter, arka plan ve animasyonlar sahibinin tarifine göre değişecek (taslak).
window.KILLRUSH = {
  ad: 'KILLRUSH',
  slogan: 'MOBILE LEGENDS · GRANGER',
  // Karakter görseli: bu klasöre bir PNG/WebP koyup adını yaz (ör. 'karakter.png'). Boşken çerçeve gösterilir.
  karakterGorseli: '',
  // Animasyonlar: false yapılırsa sayfa tamamen durgun olur (telefonda "hareketi azalt" açıksa zaten durgun)
  animasyon: true,
  renkler: { ana: '#ffb400', ikinci: '#ff3b3b', arka: '#07080c' },
  baglantilar: [
    { ad: 'Twitch', renk: '#9146ff', adres: '' },
    { ad: 'YouTube', renk: '#ff2d2d', adres: '' },
    { ad: 'Kick', renk: '#53fc18', adres: '' },
    { ad: 'TikTok', renk: '#25f4ee', adres: '' },
    { ad: 'Instagram', renk: '#e1306c', adres: '' },
    { ad: 'Discord', renk: '#5865f2', adres: '' },
    { ad: 'Trovo', renk: '#19d66b', adres: '' },
  ],
  // Yayın günleri (isteğe bağlı): ör. [{ gun: 'Cuma', saat: '21:00' }]. Boşsa bölüm görünmez.
  yayinGunleri: [],
};
