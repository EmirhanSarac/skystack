/* =========================================================
   SRC DIGITAL — SİTE AYARLARI
   Siteyi güncellemek için sadece bu dosyayı düzenle.
   ========================================================= */

window.SITE = {
  // Play Console'daki "geliştirici e-postası" ile AYNI olmalı
  email: "contact@srcdigital.com",
  location: "Türkiye",

  // Play Store geliştirici sayfan (Play Console > Mağaza varlığı > Geliştirici sayfası)
  developerUrl: "https://play.google.com/store/apps/developer?id=SRC+Digital",

  privacyUpdated: "December 9, 2026",

  // Oyunların altında "sıradaki oyun geliştiriliyor" kartı gösterilsin mi?
  showComingSoon: true,
};

/* ---------------------------------------------------------
   OYUNLAR — yeni oyun eklemek için bu listeye bir blok daha ekle.
   features[].icon seçenekleri:
   tap, flame, map, car, bolt, target, offline, globe, star, gift
   --------------------------------------------------------- */
window.GAMES = [
  {
    name: "Sky Stack",
    subtitle: "Tower Master",
    packageId: "com.skystack.oyunum",
    status: "Available on Google Play",
    icon: "assets/games/skystack/icon.png",
    cover: "assets/games/skystack/cover.jpg",
    accent: "#ffc83d",
    tags: ["Casual", "Arcade", "One-tap", "Offline"],
    tagline: "The crane swings, the block dangles… tap at just the right moment.",
    description:
      "A one-tap stacking game that's easy to pick up and hard to put down. Release blocks from a swinging crane, land perfect drops to build combos, and raise your tower past the clouds, through the sunset and out into space.",
    features: [
      { icon: "flame", title: "Perfect combos & Fever", text: "Chain flawless drops and double your score." },
      { icon: "map", title: "60 hand-made stages", text: "Collect stars and unlock new areas." },
      { icon: "car", title: "Cars, skyscrapers & more", text: "Unique themes that change how you build." },
      { icon: "bolt", title: "Power-ups", text: "Survive tough moments in Endless mode." },
    ],
    facts: [
      { value: "60", label: "Stages" },
      { value: "1-tap", label: "Controls" },
      { value: "Offline", label: "No internet needed" },
      { value: "EN · TR", label: "Languages" },
    ],
    // Mağaza ekran görüntüleri (galeri)
    screenshots: [
      "assets/games/skystack/shot-01.jpg",
      "assets/games/skystack/shot-02.jpg",
      "assets/games/skystack/shot-03.jpg",
      "assets/games/skystack/shot-04.jpg",
      "assets/games/skystack/shot-05.jpg",
      "assets/games/skystack/shot-06.jpg",
    ],
    // Anasayfadaki telefonda dönen oyun ekranları
    gameplay: [
      "assets/games/skystack/screen-01.jpg",
      "assets/games/skystack/screen-02.jpg",
      "assets/games/skystack/screen-03.jpg",
      "assets/games/skystack/screen-04.jpg",
    ],
  },
];
