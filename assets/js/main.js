// Menu ponsel
const menu = document.querySelector("#menu");
menu.addEventListener("click", () => {
  const buka = document.querySelector("#nav").classList.toggle("buka");
  menu.setAttribute("aria-expanded", buka);
});
// Filter katalog
document.querySelectorAll("[data-filter]").forEach((tombol) => {
  tombol.addEventListener("click", () => {
    const pilih = tombol.dataset.filter;
    document
      .querySelectorAll("[data-filter]")
      .forEach((t) => t.setAttribute("aria-pressed", t === tombol));
    document
      .querySelectorAll(".kain")
      .forEach((k) => (k.hidden = pilih !== "semua" && k.dataset.jenis !== pilih));
  });
});
