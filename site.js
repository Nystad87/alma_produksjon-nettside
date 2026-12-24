/* Mobilmeny – felles for alle sidene */

(() => {

  const knapp = document.getElementById("menuToggle");
  const meny = document.getElementById("mainNav");

  const sett = apen => {
    meny.classList.toggle("open", apen);
    knapp.setAttribute("aria-expanded", apen);
    knapp.setAttribute("aria-label", apen ? "Lukk meny" : "Åpne meny");
    knapp.textContent = apen ? "✕" : "☰";
  };

  knapp.addEventListener("click", () => sett(!meny.classList.contains("open")));

  meny.addEventListener("click", e => {
    if (e.target.closest("a")) sett(false);
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && meny.classList.contains("open")) {
      sett(false);
      knapp.focus();
    }
  });

})();
