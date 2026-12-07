/* ============================================================
   DATA TOKO & MENU  (edit file ini saja untuk mengubah isi web)
   ============================================================ */

const SITE = {
  name: "Kopi Fanny",   // nama toko
  // Nomor WhatsApp: awali 62, tanpa +, tanpa 0 di depan. Contoh: 6281234567890
  waNumber: "6289520482005",
  address: "Toko dan salon Fanny, Toko fanny lantai 2. Jln.sirsak no.4a,depan rs.zahirah. RT 10/01, JAGAKARSA Terletak di, Lt 2, RT.9/RW.1, Jagakarsa, Kec. Jagakarsa, Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12620",
  hours: "08.00 - 23.00 WIB",
  city: "",        // nama kota, contoh: "Bandung". Dipakai untuk SEO lokal
  instagram: "@dimsummentaiku",   // contoh: "dimsummentaiku" (tanpa @). Kosongkan jika belum ada
  mapsUrl: "https://maps.app.goo.gl/dydZbwMcnU8Ft9Uz6",     // tempel link Google Maps toko. Kosongkan jika belum ada
  siteUrl: "",     // alamat website setelah online, contoh: "https://dimsummentaiku.com"

  // Link toko di aplikasi pesan-antar. Isi yang ada saja, sisanya biarkan kosong
  delivery: {
    gofood: "",
    grabfood: "",
    shopeefood: ""
  }
};

// price dalam rupiah (angka saja). best: true -> muncul label "Bestseller"
const MENU = [
  {
    id: "dimsum",
    name: "Dimsum",
    desc: "Dimsum original.",
    best: false,
    variants: [
      { label: "4 pcs", price: 12000 },
      { label: "6 pcs", price: 18000 }
    ]
  },
  {
    id: "mentai",
    name: "Dimsum Mentai",
    desc: "Dimsum dengan saus mentai.",
    best: true,
    variants: [
      { label: "4 pcs", price: 20000 },
      { label: "6 pcs", price: 28000 }
    ]
  },
  {
    id: "bakar",
    name: "Dimsum Bakar",
    desc: "Dimsum yang dibakar.",
    best: false,
    variants: [
      { label: "4 pcs", price: 18000 },
      { label: "6 pcs", price: 25000 }
    ]
  },
  {
    id: "keju",
    name: "Dimsum Saus Keju",
    desc: "Dimsum dengan saus keju.",
    best: false,
    variants: [
      { label: "4 pcs", price: 20000 },
      { label: "6 pcs", price: 28000 }
    ]
  }
];

const EXTRAS = [
  {
    id: "chili",
    name: "Chili oil",
    desc: "Tambahan pedas.",
    best: false,
    variants: [{ label: "1 porsi", price: 2000 }]
  }
];