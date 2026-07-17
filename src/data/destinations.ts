export interface Destination {
  slug: string;
  name: string;
  description: string;
  image: string;
  highlights: string[];
}

export const cities: Destination[] = [
  {
    slug: "istanbul",
    name: "İstanbul",
    description: "Tarih ve modernliğin buluştuğu eşsiz şehir. Boğaz manzaraları, tarihi yarımada ve eşsiz mutfağıyla büyüleyici.",
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800&q=80",
    highlights: ["Ayasofya", "Sultanahmet Camii", "Kapalıçarşı", "Boğaz Turu", "Topkapı Sarayı"],
  },
  {
    slug: "ankara",
    name: "Ankara",
    description: "Türkiye'nin başkenti, modern yüzü ve tarihi dokusuyla keşfedilmeyi bekliyor.",
    image: "https://images.unsplash.com/photo-1610890690446-ee1e5b1b1b1b?w=800&q=80",
    highlights: ["Anıtkabir", "Kocatepe Camii", "Ankara Kalesi", "Gençlik Parkı", "Etnografya Müzesi"],
  },
  {
    slug: "izmir",
    name: "İzmir",
    description: "Ege'nin incisi, tarihi ve doğal güzellikleriyle büyüleyici bir şehir.",
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=800&q=80",
    highlights: ["Kordon", "Efes Antik Kenti", "Şirince Köyü", "Alaçatı", "Kemeraltı Çarşısı"],
  },
  {
    slug: "antalya",
    name: "Antalya",
    description: "Türkiye'nin turizm başkenti, masmavi denizi ve tarihi kalıntılarıyla cennet.",
    image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28f8e?w=800&q=80",
    highlights: ["Kaleiçi", "Düden Şelalesi", "Olympos", "Patara Plajı", "Aspendos"],
  },
  {
    slug: "bursa",
    name: "Bursa",
    description: "Yeşilin her tonunu barındıran, tarihi ve doğal güzellikleriyle büyüleyici şehir.",
    image: "https://images.unsplash.com/photo-1610890690446-ee1e5b1b1b1b?w=800&q=80",
    highlights: ["Uludağ", "Yeşil Türbe", "İskender Kebap", "Cumalıkızık", "Ulu Camii"],
  },
  {
    slug: "trabzon",
    name: "Trabzon",
    description: "Karadeniz'in incisi, yemyeşil doğası ve tarihiyle büyüleyici bir şehir.",
    image: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80",
    highlights: ["Sümela Manastırı", "Uzungöl", "Ayasofya Müzesi", "Boztepe", "Akçaabat Köftesi"],
  },
  {
    slug: "mugla",
    name: "Muğla",
    description: "Ege ve Akdeniz'in kucaklaştığı, doğal güzellikleriyle ünlü tatil cenneti.",
    image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&q=80",
    highlights: ["Bodrum", "Fethiye", "Marmaris", "Ölüdeniz", "Dalyan"],
  },
  {
    slug: "nevsehir",
    name: "Nevşehir",
    description: "Peri bacaları ve yer altı şehirleriyle masalsı bir coğrafya.",
    image: "https://images.unsplash.com/photo-1543854926-5c9b4e7a2b3b?w=800&q=80",
    highlights: ["Göreme Açık Hava Müzesi", "Peri Bacaları", "Derinkuyu Yeraltı Şehri", "Uçhisar Kalesi", "Paşabağ"],
  },
  {
    slug: "edirne",
    name: "Edirne",
    description: "Osmanlı'ya başkentlik yapmış, tarihi ve kültürel zenginlikleriyle dolu şehir.",
    image: "https://images.unsplash.com/photo-1610890690446-ee1e5b1b1b1b?w=800&q=80",
    highlights: ["Selimiye Camii", "Edirne Sarayı", "Kırkpınar", "Tarihi Köprüler", "Edirne Mutfağı"],
  },
  {
    slug: "canakkale",
    name: "Çanakkale",
    description: "Tarihin ve doğanın iç içe geçtiği, Çanakkale Savaşları'nın izlerini taşıyan şehir.",
    image: "https://images.unsplash.com/photo-1610890690446-ee1e5b1b1b1b?w=800&q=80",
    highlights: ["Gelibolu Yarımadası", "Aynalı Çarşı", "Troya Antik Kenti", "Kilitbahir Kalesi", "Assos"],
  },
];

export const countries: Destination[] = [
  {
    slug: "fransa",
    name: "Fransa",
    description: "Romantizmin başkenti Paris'ten Provence'ın lavanta tarlalarına kadar büyüleyici bir ülke.",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80",
    highlights: ["Eyfel Kulesi", "Louvre Müzesi", "Versay Sarayı", "Provence", "Nice"],
  },
  {
    slug: "italya",
    name: "İtalya",
    description: "Tarih, sanat ve mutfağın başkenti. Roma, Venedik ve Floransa ile büyüleyici.",
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=800&q=80",
    highlights: ["Kolezyum", "Venedik Kanalları", "Pisa Kulesi", "Floransa", "Amalfi Sahili"],
  },
  {
    slug: "ispanya",
    name: "İspanya",
    description: "Flamenko, paella ve güneşin tadını çıkaracağınız canlı bir ülke.",
    image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800&q=80",
    highlights: ["Barselona", "Madrid", "Endülüs", "Sagrada Familia", "Alhambra"],
  },
  {
    slug: "almanya",
    name: "Almanya",
    description: "Tarihi kaleleri, modern şehirleri ve doğal güzellikleriyle keşfedilesi ülke.",
    image: "https://images.unsplash.com/photo-1569949381669-ecf31ae8f613?w=800&q=80",
    highlights: ["Berlin Duvarı", "Neuschwanstein Şatosu", "Köln Katedrali", "Münih", "Ren Vadisi"],
  },
  {
    slug: "ingiltere",
    name: "İngiltere",
    description: "Kraliyet tarihi, modern şehirleri ve yeşil kırlarıyla eşsiz bir ülke.",
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800&q=80",
    highlights: ["Big Ben", "Buckingham Sarayı", "Stonehenge", "Lake District", "Oxford"],
  },
  {
    slug: "yunanistan",
    name: "Yunanistan",
    description: "Antik medeniyetlerin beşiği, masmavi denizi ve bembeyaz evleriyle cennet.",
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80",
    highlights: ["Atina Akropolisi", "Santorini", "Mikonos", "Olimpos Dağı", "Delfi"],
  },
  {
    slug: "hollanda",
    name: "Hollanda",
    description: "Lale tarlaları, yel değirmenleri ve kanallarıyla masalsı bir ülke.",
    image: "https://images.unsplash.com/photo-1504512485720-7d83a16ee930?w=800&q=80",
    highlights: ["Amsterdam Kanalları", "Keukenhof Bahçeleri", "Zaanse Schans", "Rotterdam", "Utrecht"],
  },
  {
    slug: "isvicre",
    name: "İsviçre",
    description: "Alpler'in büyüleyici manzaraları, çikolatası ve saatleriyle ünlü ülke.",
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80",
    highlights: ["Alpler", "Cenevre Gölü", "Zürih", "Interlaken", "Matterhorn"],
  },
  {
    slug: "portekiz",
    name: "Portekiz",
    description: "Okyanus kıyısında, tarihi ve renkli şehirleriyle büyüleyici bir ülke.",
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?w=800&q=80",
    highlights: ["Lizbon", "Porto", "Algarve Sahili", "Sintra", "Madeira"],
  },
  {
    slug: "avusturya",
    name: "Avusturya",
    description: "Müzik, sanat ve doğal güzelliklerin buluştuğu Alp ülkesi.",
    image: "https://images.unsplash.com/photo-1514924013411-cbf25faa35bb?w=800&q=80",
    highlights: ["Viyana", "Salzburg", "Hallstatt", "Innsbruck", "Schönbrunn Sarayı"],
  },
];