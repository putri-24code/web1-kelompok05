// Menu ponsel
const menu = document.querySelector("#menu");
menu.addEventListener("click", () => {
  const buka = document.querySelector("#nav").classList.toggle("buka");
  menu.setAttribute("aria-expanded", buka);
});
