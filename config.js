/* =========================================================
   SRC DIGITAL — SİTE AYARLARI
   Siteyi güncellemek için sadece bu dosyayı düzenle.
   ========================================================= */

window.SITE = {
  // Play Console'daki "geliştirici e-postası" ile AYNI olmalı
  email: "srcdigitalofficial@gmail.com",
  location: "Türkiye",

  // Play Store geliştirici sayfan (Play Console > Mağaza varlığı > Geliştirici sayfası)
  developerUrl: "https://play.google.com/store/apps/developer?id=SRC+Digital",

  privacyUpdated: "December 19, 2026",

  // Oyunların altında "sıradaki oyun geliştiriliyor" kartı gösterilsin mi?
  // (Mega Factory şu an "yakında" olarak listede; yeni bir oyuna başlayınca true yap)
  showComingSoon: false,
};

/* ---------------------------------------------------------
   OYUNLAR — yeni oyun eklemek için bu listeye bir blok daha ekle.
   features[].icon seçenekleri:
   tap, flame, map, car, bolt, target, offline, globe, star, gift,
   factory, ship, deal, chart
   İsteğe bağlı alanlar:
   comingSoon: true  -> Google Play düğmesi yerine "yakında" rozeti (oyun yayınlanınca sil)
   page: "/..."      -> oyunun kendi sayfasına bağlantı
   note: "..."       -> düğmenin altındaki küçük yazı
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
    note: "Free · Contains ads",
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
    // Anasayfanın en üstündeki panel: oyun ekranları (sırayla döner) ve panel rengi. İlk iki oyun gösterilir.
    hero: [
      "assets/games/skystack/hero-01.webp",
      "assets/games/skystack/hero-02.webp",
      "assets/games/skystack/hero-03.webp",
    ],
    heroBg: "linear-gradient(170deg, #5b2a86 0%, #c2416b 60%, #ff8a4c 100%)",
  },
  {
    name: "Mega Factory",
    subtitle: "Tycoon",
    packageId: "com.srcdigital.megafactory",
    // Google Play'de yayınlanınca: comingSoon satırını sil, status'ü "Available on Google Play" yap.
    // /mega-factory sayfasındaki rozetler de buradan güncellenir.
    comingSoon: true,
    status: "Coming soon to Google Play",
    page: "/mega-factory",
    icon: "assets/games/megafactory/icon.webp",
    cover: "assets/games/megafactory/cover.jpg",
    accent: "#ff8a1f",
    note: "No ads",
    tags: ["Tycoon", "Simulation", "Isometric", "Offline"],
    tagline: "From a small workshop to a world empire.",
    description:
      "Set up production lines, watch products roll down the belts and ship them by truck and sea. Switch to three shifts, follow the seasons and grow one small workshop into a holding with factories around the world.",
    features: [
      { icon: "factory", title: "Living production lines", text: "Build by day, run through the night." },
      { icon: "ship", title: "Export from your harbour", text: "Load ships in coastal cities and sell overseas." },
      { icon: "deal", title: "Contracts that pay", text: "Weigh the reward, the penalty and the deadline." },
      { icon: "chart", title: "Follow the money", text: "Wages, materials and R&D in one clear report." },
    ],
    facts: [
      { value: "15", label: "Cities" },
      { value: "3", label: "Big campuses" },
      { value: "8", label: "Factory levels" },
      { value: "EN · TR", label: "Languages" },
    ],
    screenshots: [
      "assets/games/megafactory/shot-01-en.webp",
      "assets/games/megafactory/shot-02-en.webp",
      "assets/games/megafactory/shot-03-en.webp",
      "assets/games/megafactory/shot-04-en.webp",
      "assets/games/megafactory/shot-05-en.webp",
      "assets/games/megafactory/shot-06-en.webp",
      "assets/games/megafactory/shot-07-en.webp",
      "assets/games/megafactory/shot-08-en.webp",
    ],
    // Anasayfanın en üstündeki panel: oyun ekranları (sırayla döner) ve panel rengi. İlk iki oyun gösterilir.
    hero: [
      "assets/games/megafactory/hero-01.webp",
      "assets/games/megafactory/hero-02.webp",
      "assets/games/megafactory/hero-03.webp",
    ],
    heroBg: "linear-gradient(170deg, #1556c4 0%, #1e93e0 60%, #46c8f0 100%)",
  },
];
