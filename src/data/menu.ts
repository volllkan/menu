export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  imageUrl?: string;
};

export const categories = [
  "Çorbalar",
  "Ana Yemekler",
  "Izgaralar",
  "Tatlılar",
  "İçecekler",
];

export const menuItems: MenuItem[] = [
  // Çorbalar
  {
    id: "c1",
    name: "Mercimek Çorbası",
    description: "Kırmızı mercimek, tereyağı ve nane sosu ile geleneksel Türk çorbası.",
    price: 60,
    category: "Çorbalar",
    imageUrl: "mercimekcorba.jpg",
  },
  {
    id: "c2",
    name: "Ezogelin Çorbası",
    description: "Bulgur, nane ve baharatlarla zenginleştirilmiş yöresel lezzet.",
    price: 65,
    category: "Çorbalar",
    imageUrl: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "c3",
    name: "İşkembe Çorbası",
    description: "Sarımsaklı ve sirkeli sosuyla şifa deposu, nefis işkembe.",
    price: 90,
    category: "Çorbalar",
    imageUrl: "iskembe.jpg",
  },
  {
    id: "c4",
    name: "Kelle Paça",
    description: "Özel terbiyesiyle, uzun saatler pişmiş efsanevi kelle paça çorbası.",
    price: 110,
    category: "Çorbalar",
    imageUrl: "kellepaca.webp",
  },

  // Ana Yemekler
  {
    id: "a1",
    name: "Kuru Fasulye",
    description: "Taş fırında ağır ağır pişmiş, tereyağlı ve pastırmalı ispir fasulyesi.",
    price: 180,
    category: "Ana Yemekler",
    imageUrl: "https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "a2",
    name: "Karnıyarık",
    description: "Özenle seçilmiş patlıcanların kıyma, domates ve biber ile fırınlanması.",
    price: 210,
    category: "Ana Yemekler",
    imageUrl: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "a3",
    name: "Kayseri Mantısı",
    description: "El açması hamur, özel kıyma harcı, sarımsaklı yoğurt ve tereyağlı sos.",
    price: 230,
    category: "Ana Yemekler",
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "a4",
    name: "Hünkar Beğendi",
    description: "Közlenmiş patlıcan beğendi üzerinde lokum gibi kuzu tas kebabı.",
    price: 350,
    category: "Ana Yemekler",
    imageUrl: "https://images.unsplash.com/photo-1614398751058-eb2e0bf63e53?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "a5",
    name: "Zeytinyağlı Enginar",
    description: "Taze bezelye, havuç ve sızma zeytinyağı ile hazırlanan hafif lezzet.",
    price: 150,
    category: "Ana Yemekler",
    imageUrl: "zeytinyagli-enginar.jpeg",
  },
  {
    id: "a6",
    name: "Ali Nazik",
    description: "Sarımsaklı yoğurtlu köz patlıcan üzerinde tereyağlı kuzu eti.",
    price: 320,
    category: "Ana Yemekler",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800",
  },

  // Izgaralar
  {
    id: "i1",
    name: "Adana Kebap",
    description: "Zırh ile çekilmiş kuzu eti ve kuyruk yağı, közlenmiş biber ve lavaş ile.",
    price: 320,
    category: "Izgaralar",
    imageUrl: "adanakebap.jpg",
  },
  {
    id: "i2",
    name: "Urfa Kebap",
    description: "Acısız, zırh kıymasından hazırlanan özel Urfa lezzeti.",
    price: 320,
    category: "Izgaralar",
    imageUrl: "urfakebap.webp",
  },
  {
    id: "i3",
    name: "Tavuk Şiş",
    description: "Özel sosla marine edilmiş lokum gibi tavuk göğsü şişleri.",
    price: 260,
    category: "Izgaralar",
    imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "i4",
    name: "Kasap Köfte",
    description: "Geleneksel baharatlarla yoğrulmuş, mangal ateşinde pişmiş ev yapımı köfte.",
    price: 280,
    category: "Izgaralar",
    imageUrl: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "i5",
    name: "Kuzu Şiş",
    description: "Süt kuzusundan özenle seçilmiş etlerin mangalda ağır ateşte pişimi.",
    price: 400,
    category: "Izgaralar",
    imageUrl: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "i6",
    name: "Karışık Izgara",
    description: "Adana kebap, tavuk şiş, kuzu şiş ve köfteden oluşan efsanevi ziyafet tabağı.",
    price: 550,
    category: "Izgaralar",
    imageUrl: "https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=800",
  },

  // Tatlılar
  {
    id: "t1",
    name: "Fıstıklı Baklava",
    description: "Bol fıstıklı, incecik açılmış 40 kat yufka ve tam kıvamında şerbet.",
    price: 150,
    category: "Tatlılar",
    imageUrl: "fistikli.jpg",
  },
  {
    id: "t2",
    name: "Cevizli Baklava",
    description: "Özel cevizlerle hazırlanan çıtır çıtır klasik baklava.",
    price: 130,
    category: "Tatlılar",
    imageUrl: "fistikli.jpg",
  },
  {
    id: "t3",
    name: "Fırın Sütlaç",
    description: "Taze köy sütüyle hazırlanmış, üzeri nar gibi kızarmış hafif tatlı.",
    price: 90,
    category: "Tatlılar",
    imageUrl: "fırınsutlac.webp",
  },
  {
    id: "t4",
    name: "Peynirli Künefe",
    description: "Hatay peyniri ve tel kadayıfın muhteşem uyumu, yanında dondurma ile.",
    price: 160,
    category: "Tatlılar",
    imageUrl: "kunefe.webp",
  },
  {
    id: "t5",
    name: "Kazandibi",
    description: "Sütün enfes lezzetinin karamelize bir dokuyla buluştuğu nefis tatlı.",
    price: 85,
    category: "Tatlılar",
    imageUrl: "kazandibi.jpg",
  },
  {
    id: "t6",
    name: "Trileçe",
    description: "Üç farklı sütle hazırlanan, üzeri karamel soslu hafif Balkan tatlısı.",
    price: 120,
    category: "Tatlılar",
    imageUrl: "trilice.webp",
  },

  // İçecekler
  {
    id: "d1",
    name: "Yayık Ayranı",
    description: "Bol köpüklü, serinletici ev yapımı taze ayran.",
    price: 45,
    category: "İçecekler",
    imageUrl: "yayik-ayran.jpg",
  },
  {
    id: "d2",
    name: "Türk Kahvesi",
    description: "Közde ağır ağır pişmiş, lokum eşliğinde servis edilen bol köpüklü kahve.",
    price: 60,
    category: "İçecekler",
    imageUrl: "turk-kahvesi.webp",
  },
  {
    id: "d3",
    name: "Demleme Çay",
    description: "İnce belli bardakta, tavşan kanı taze demlenmiş Rize çayı.",
    price: 25,
    category: "İçecekler",
    imageUrl: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "d4",
    name: "Osmanlı Şerbeti",
    description: "Gül, tarçın, karanfil ve taze meyvelerle hazırlanan geleneksel serinlik.",
    price: 70,
    category: "İçecekler",
    imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: "d5",
    name: "Şalgam Suyu",
    description: "Adana'dan özel getirilen, acılı veya acısız seçenekleriyle doğal şalgam.",
    price: 50,
    category: "İçecekler",
    imageUrl: "salgamsuyu.webp",
  },
  {
    id: "d6",
    name: "Taze Sıkım Portakal",
    description: "Günlük taze sıkılmış mevsim portakalları.",
    price: 80,
    category: "İçecekler",
    imageUrl: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&q=80&w=800",
  },
];
