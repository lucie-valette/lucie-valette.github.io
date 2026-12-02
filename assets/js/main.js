// Deux petites fonctions, rien d'autre :
// 1. indiquer dans le sommaire la section en cours de lecture ;
// 2. copier l'adresse e-mail dans le presse-papiers.

(function () {
  "use strict";

  // 1. Sommaire : la section visible reçoit aria-current="true"
  var links = document.querySelectorAll(".toc a[href^='#']");
  if (links.length && "IntersectionObserver" in window) {
    var byId = {};
    links.forEach(function (link) {
      byId[link.getAttribute("href").slice(1)] = link;
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (l) {
            l.removeAttribute("aria-current");
          });
          var current = byId[entry.target.id];
          if (current) current.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    Object.keys(byId).forEach(function (id) {
      var section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  }

  // 2. Bouton « Copier l'adresse »
  var button = document.querySelector(".copy-button");
  var feedback = document.querySelector(".copy-feedback");
  if (button && feedback && navigator.clipboard) {
    button.hidden = false;
    button.addEventListener("click", function () {
      navigator.clipboard.writeText(button.dataset.copy).then(
        function () {
          feedback.textContent = button.dataset.done;
        },
        function () {
          feedback.textContent = button.dataset.fail;
        }
      );
    });
  }
})();
