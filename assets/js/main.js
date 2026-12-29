// Petits comportements du site, sans bibliothèque :
// 1. menu mobile ;
// 2. ombre sous l'en-tête quand on défile ;
// 3. apparition des blocs au défilement ;
// 4. fermeture des sous-menus « Projets » et « Parcours » ;
// 5. copie de l'adresse e-mail.

(function () {
  "use strict";

  // 1. Menu mobile
  var bouton = document.querySelector("[data-nav-bouton]");
  var nav = document.querySelector("[data-nav]");
  if (bouton && nav) {
    bouton.hidden = false;

    var ouvrir = function (etat) {
      bouton.setAttribute("aria-expanded", String(etat));
      nav.classList.toggle("est-ouverte", etat);
      document.body.classList.toggle("menu-ouvert", etat);
    };

    bouton.addEventListener("click", function () {
      ouvrir(bouton.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && bouton.getAttribute("aria-expanded") === "true") {
        ouvrir(false);
        bouton.focus();
      }
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) ouvrir(false);
    });

    // Repasse en menu normal si l'écran s'élargit
    window.matchMedia("(min-width: 56rem)").addEventListener("change", function (m) {
      if (m.matches) ouvrir(false);
    });
  }

  // 2. En-tête
  var entete = document.querySelector("[data-entete]");
  if (entete) {
    var majEntete = function () {
      entete.classList.toggle("est-defile", window.scrollY > 8);
    };
    majEntete();
    window.addEventListener("scroll", majEntete, { passive: true });
  }

  // 3. Apparition au défilement
  // Ce qui est déjà à l'écran ne bouge pas : seuls les blocs situés plus bas s'animent.
  // Après un rafraîchissement, un retour ou un lien vers une ancre, rien ne s'anime.
  var arrivee = performance.getEntriesByType("navigation")[0];
  var nouvelleVisite = !location.hash && (!arrivee || arrivee.type === "navigate");

  if (nouvelleVisite && "IntersectionObserver" in window) {
    var observateur = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (entree) {
          if (!entree.isIntersecting) return;
          entree.target.classList.replace("a-venir", "est-visible");
          observateur.unobserve(entree.target);
          // Une fois l'animation finie, on laisse la main aux effets de survol
          window.setTimeout(function () {
            entree.target.classList.remove("est-visible");
          }, 1400);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    document.querySelectorAll("[data-apparition]").forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) return;
      el.classList.add("a-venir");
      observateur.observe(el);
    });
  }

  // 4. Sous-menus : <details> s'ouvre tout seul,
  //    on ajoute seulement la fermeture (clic à côté, touche Échap, sortie au clavier).
  //    Sur mobile, les sous-menus sont l'un sous l'autre : fermer le premier décalerait
  //    le second pendant qu'on appuie dessus, donc chacun reste ouvert.
  var menuLarge = window.matchMedia("(min-width: 56rem)");
  document.querySelectorAll("[data-sous-menu]").forEach(function (sousMenu) {
    document.addEventListener("click", function (e) {
      if (menuLarge.matches && !sousMenu.contains(e.target)) sousMenu.open = false;
    });
    sousMenu.addEventListener("focusout", function (e) {
      if (menuLarge.matches && e.relatedTarget && !sousMenu.contains(e.relatedTarget)) sousMenu.open = false;
    });
    sousMenu.addEventListener("keydown", function (e) {
      if (e.key !== "Escape" || !sousMenu.open) return;
      e.stopPropagation(); // sur mobile, Échap ferme d'abord le sous-menu, puis le menu
      sousMenu.open = false;
      sousMenu.querySelector("summary").focus();
    });
  });

  // 5. Bouton « Copier l'adresse »
  var copie = document.querySelector(".copie");
  var retour = document.querySelector(".copie__retour");
  if (copie && retour && navigator.clipboard) {
    copie.hidden = false;
    copie.addEventListener("click", function () {
      navigator.clipboard.writeText(copie.dataset.copie).then(
        function () {
          retour.textContent = copie.dataset.ok;
        },
        function () {
          retour.textContent = copie.dataset.echec;
        }
      );
    });
  }
})();
