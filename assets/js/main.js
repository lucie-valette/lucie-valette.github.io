// Petits comportements du site, sans bibliothèque :
// 1. menu mobile ;
// 2. ombre sous l'en-tête quand on défile ;
// 3. apparition des blocs au défilement ;
// 4. sous-menu de la page Parcours qui suit la section lue ;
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
  var aAnimer = document.querySelectorAll("[data-apparition]");
  var montrer = function (el) {
    el.classList.add("est-visible");
    // Une fois l'animation finie, on retire l'attribut pour laisser
    // la main aux effets de survol.
    var delai = parseFloat(getComputedStyle(el).getPropertyValue("--delai")) || 0;
    window.setTimeout(function () {
      el.removeAttribute("data-apparition");
      el.classList.remove("est-visible");
    }, 900 + delai * 90);
  };

  if ("IntersectionObserver" in window) {
    var observateur = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (entree) {
          if (!entree.isIntersecting) return;
          montrer(entree.target);
          observateur.unobserve(entree.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    aAnimer.forEach(function (el) {
      observateur.observe(el);
    });
  } else {
    aAnimer.forEach(montrer);
  }

  // 4. Sous-menu de la page Parcours
  var liens = document.querySelectorAll("[data-sous-nav] a[href^='#']");
  if (liens.length && "IntersectionObserver" in window) {
    var parId = {};
    liens.forEach(function (lien) {
      parId[lien.getAttribute("href").slice(1)] = lien;
    });

    var suivi = new IntersectionObserver(
      function (entrees) {
        entrees.forEach(function (entree) {
          if (!entree.isIntersecting) return;
          liens.forEach(function (l) {
            l.removeAttribute("aria-current");
          });
          var courant = parId[entree.target.id];
          if (courant) {
            courant.setAttribute("aria-current", "true");
            // Sur mobile, le sous-menu défile horizontalement : on garde le lien actif visible
            var liste = courant.closest("ul");
            if (liste && liste.scrollWidth > liste.clientWidth) {
              liste.scrollTo({ left: courant.offsetLeft - 16, behavior: "smooth" });
            }
          }
        });
      },
      { rootMargin: "-35% 0px -60% 0px" }
    );

    Object.keys(parId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) suivi.observe(section);
    });
  }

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
