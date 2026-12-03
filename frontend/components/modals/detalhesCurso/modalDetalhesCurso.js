// =========================================================
// DaenaComu — Catálogo de cursos
// Arquivo de scripts
// =========================================================

// ---------- 1. Menu no celular ----------
const botaoMenu = document.getElementById("menuBotao");
const menu = document.getElementById("menu");

botaoMenu.addEventListener("click", () => {
  const aberto = menu.classList.toggle("menu--aberto");
  botaoMenu.textContent = aberto ? "✕" : "☰";
}); 

// Fecha o menu ao clicar em um link
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("menu--aberto");
    botaoMenu.textContent = "☰";
  });
});
