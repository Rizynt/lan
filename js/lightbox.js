/* ==========================================================
   lightbox.js — Filter Galeri & Modal Lightbox Aksesibel
   ========================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var galleryGrid = document.getElementById("gallery-grid");
    var lightbox = document.getElementById("gallery-lightbox");
    if (!galleryGrid || !lightbox) {
      return;
    }

    var filterButtons = document.querySelectorAll(".filter-btn");
    var allCards = Array.prototype.slice.call(galleryGrid.querySelectorAll(".gallery-card"));
    var lightboxImg = document.getElementById("lightbox-img");
    var lightboxTitle = document.getElementById("lightbox-title");
    var lightboxCaption = document.getElementById("lightbox-caption");
    var closeBtn = document.getElementById("lightbox-close");
    var prevBtn = document.getElementById("lightbox-prev");
    var nextBtn = document.getElementById("lightbox-next");

    var currentIndex = 0;
    var lastTrigger = null;

    function getVisibleCards() {
      return allCards.filter(function (card) {
        return !card.classList.contains("is-hidden");
      });
    }

    function renderLightbox(index) {
      var visible = getVisibleCards();
      if (!visible.length) {
        return;
      }

      if (index < 0) {
        index = visible.length - 1;
      } else if (index >= visible.length) {
        index = 0;
      }

      currentIndex = index;
      var card = visible[currentIndex];
      var img = card.querySelector("img");
      var titleEl = card.querySelector(".gallery-card__title");
      var descEl = card.querySelector(".gallery-card__desc");

      lightboxImg.setAttribute("src", img.getAttribute("src"));
      lightboxImg.setAttribute("alt", img.getAttribute("alt") || "");
      lightboxTitle.textContent = titleEl ? titleEl.textContent : "";
      lightboxCaption.textContent = descEl ? descEl.textContent : "";
    }

    function openLightbox(card) {
      var visible = getVisibleCards();
      var index = visible.indexOf(card);
      if (index === -1) {
        index = 0;
      }

      lastTrigger = document.activeElement;
      renderLightbox(index);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) {
        closeBtn.focus();
      }
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      if (lastTrigger && typeof lastTrigger.focus === "function") {
        lastTrigger.focus();
      }
    }

    // Category Filter
    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var category = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("is-active");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("is-active");
        btn.setAttribute("aria-pressed", "true");

        allCards.forEach(function (card) {
          var cardCat = card.getAttribute("data-category");
          var show = category === "all" || cardCat === category;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });

    // Open Lightbox on Card Trigger Click
    allCards.forEach(function (card) {
      var trigger = card.querySelector(".gallery-card__trigger");
      if (!trigger) {
        return;
      }
      trigger.addEventListener("click", function () {
        openLightbox(card);
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        renderLightbox(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        renderLightbox(currentIndex + 1);
      });
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (!lightbox.classList.contains("is-open")) {
        return;
      }
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        renderLightbox(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        renderLightbox(currentIndex + 1);
      }
    });
  });
})();
