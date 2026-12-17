// ESCANOR NFC sayfası — DÜZENLENECEK TEK DOSYA.
// Bağlantılar bilerek BOŞ: sahibi kendi profil adreslerini yazınca o düğme açılır. Boş düğme "yakında" görünür ve hiçbir yere gitmez.
window.ESCANOR = {
  ad: 'ESCANOR',
  slogan: 'MOBILE LEGENDS · GRANGER',
  // Güneşin ortasındaki görsel: bu klasöre bir PNG/WebP koyup adını yaz. Boşken "E" arması görünür.
  karakterGorseli: '',
  // Arka plan videosu: bu klasöre kısa, SESSİZ bir MP4 koyup adını yaz. Boşken güneş arması görünür.
  arkaVideo: 'arka.mp4',
  // Video açılmadan önce (ve "hareketi azalt" açıkken) görünen resim
  kapakGorseli: 'kapak.jpg',
  // Telefonda video yerine gosterilen hareketli resim (videoyu degistirirsen bunu da yeniden uret)
  yedekAnimasyon: 'arka.webp',
  // false yapılırsa sayfa tamamen durgun olur (telefonda "hareketi azalt" açıksa zaten durgun)
  animasyon: true,
  renkler: { ana: '#ffb400', ikinci: '#ff4d1a', arka: '#070403' },
  baglantilar: [
    { ad: 'Twitch', renk: '#a970ff', adres: 'https://www.twitch.tv/eskanorzum' },
    { ad: 'YouTube', renk: '#ff4444', adres: 'https://www.youtube.com/@ESKANOR.ZUM7' },
    { ad: 'Kick', renk: '#53fc18', adres: 'https://kick.com/eskanorkim' },
    { ad: 'TikTok', renk: '#25f4ee', adres: 'https://www.tiktok.com/@killrush' },
    { ad: 'Instagram', renk: '#ff4f8b', adres: 'https://www.instagram.com/kill_rush_zum' },
    { ad: 'Discord', renk: '#8b95ff', adres: 'https://discord.gg/qxE5puNu8t' },
  ],
  // Yayın günleri (isteğe bağlı): ör. [{ gun: 'Cuma', saat: '21:00' }]. Boşsa bölüm görünmez.
  yayinGunleri: [],
};
