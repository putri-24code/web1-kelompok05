// Data awal (fiktif), kembali seperti semula saat halaman dimuat ulang
const data = [
  ["PS-001", "Aluh", "Gigi Haruan", 2, "Menunggu"],
  ["PS-002", "Utuh", "Bayam Raja", 1, "Diproses"],
  ["PS-003", "Diang", "Hiris Pudak", 4, "Dikirim"],
  ["PS-004", "Amang", "Naga Balimbur", 1, "Selesai"],
  ["PS-005", "Galuh", "Kulat Karikit", 3, "Menunggu"],
  ["PS-006", "Anang", "Gigi Haruan", 5, "Diproses"],
  ["PS-007", "Acil", "Kangkung Kaombakan", 2, "Selesai"],
  ["PS-008", "Julak", "Bayam Raja", 6, "Dikirim"],
];
const warna = { Menunggu: "warning", Diproses: "info", Dikirim: "primary", Selesai: "success" };
const $ = (s) => document.querySelector(s);
