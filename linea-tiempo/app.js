(function () {
  "use strict";

  const events = window.CONGRESS_EVENTS || [];
  const dayOrder = ["lunes", "miercoles", "jueves", "viernes"];
  const dayInfo = {
    lunes: { label: "Lunes 23 Nov", heading: "LUNES · 23 NOVIEMBRE", date: "23 NOV" },
    miercoles: { label: "Miércoles 25 Nov", heading: "MIÉRCOLES · 25 NOVIEMBRE", date: "25 NOV" },
    jueves: { label: "Jueves 26 Nov", heading: "JUEVES · 26 NOVIEMBRE", date: "26 NOV" },
    viernes: { label: "Viernes 27 Nov", heading: "VIERNES · 27 NOVIEMBRE", date: "27 NOV" }
  };
  const days = [
    { key: "all", label: "Todos" },
    { key: "lunes", label: "Lunes 23 Nov" },
    { key: "miercoles", label: "Miércoles 25 Nov" },
    { key: "jueves", label: "Jueves 26 Nov" },
    { key: "viernes", label: "Viernes 27 Nov" }
  ];
  const timeline = document.getElementById("timeline");
  const dayFilters = document.getElementById("day-filters");
  const typeFilter = document.getElementById("type-filter");
  const resultCount = document.getElementById("result-count");
  const emptyState = document.getElementById("empty-state");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCount = document.getElementById("lightbox-count");
  let activeDay = "all";
  let visibleImages = [];
  let activeImageIndex = 0;
  let observer;

  const placeholder = "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#102740"/><stop offset="1" stop-color="#071426"/></linearGradient></defs><rect width="640" height="420" fill="url(#g)"/><circle cx="320" cy="170" r="42" fill="none" stroke="#57d9e8" stroke-opacity=".65" stroke-width="3"/><path d="M265 278l38-43 30 31 24-25 34 37H265z" fill="#57d9e8" fill-opacity=".26"/><text x="320" y="345" fill="#91a5ba" font-family="sans-serif" font-size="18" text-anchor="middle">Evidencia no disponible</text></svg>'
  );

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  window.handleEvidenceError = function (image) {
    image.onerror = null;
    image.src = placeholder;
    image.classList.add("image-fallback");
  };

  function renderDayFilters() {
    dayFilters.innerHTML = days.map(function (day) {
      const selected = day.key === activeDay ? "true" : "false";
      return '<button class="filter-chip" type="button" data-day="' + day.key +
        '" aria-pressed="' + selected + '">' + escapeHtml(day.label) + "</button>";
    }).join("");
  }

  function renderEvent(event, eventIndex) {
    const typeClass = {
      "Taller": "badge-taller",
      "Conferencia Magistral": "badge-magistral",
      "Demostración": "badge-demostracion"
    }[event.type] || "";
    const gallery = event.evidence || [];
    const galleryMarkup = gallery.length
      ? '<div class="evidence-gallery">' + gallery.map(function (image, imageIndex) {
        const galleryIndex = visibleImages.length;
        visibleImages.push({
          src: image.src,
          alt: image.alt,
          title: event.title,
          dayLabel: event.dayLabel
        });
        return '<button class="evidence-button" type="button" data-gallery-index="' + galleryIndex +
          '" aria-label="Ampliar evidencia ' + (imageIndex + 1) + ' de ' + escapeHtml(event.title) + '">' +
          '<img src="' + escapeHtml(image.src) + '" alt="' + escapeHtml(image.alt) +
          '" loading="lazy" onerror="handleEvidenceError(this)"></button>';
      }).join("") + '</div><p class="evidence-note">Evidencia fotográfica de ' + escapeHtml(event.dayLabel) + "</p>"
      : '<p class="evidence-note">No hay evidencia fotográfica disponible para esta actividad.</p>';

    return '<article class="event-card" style="--card-index:' + eventIndex + '">' +
      '<div class="event-meta"><time class="event-time">' + escapeHtml(event.time) + '</time>' +
      '<span class="event-badge ' + typeClass + '">' + escapeHtml(event.type) + "</span></div>" +
      '<h3 class="event-title">' + escapeHtml(event.title) + "</h3>" +
      '<div class="event-details"><span><span class="detail-icon" aria-hidden="true">⌖</span>' +
      escapeHtml(event.venue) + '</span><span><span class="detail-icon" aria-hidden="true">◉</span>' +
      escapeHtml(event.speaker) + "</span></div>" +
      '<div class="event-divider"></div>' +
      '<section class="event-evidence" aria-label="Galería de evidencias">' +
      '<h4 class="evidence-heading">EVIDENCIAS</h4>' + galleryMarkup + "</section>" +
      '<div class="event-divider"></div>' +
      '<section class="event-reflection" aria-label="Reflexión personal">' +
      '<h4 class="reflection-heading">MI REFLEXIÓN</h4>' +
      '<div class="reflection-grid">' +
      '<div class="reflection-block"><h4><span>01</span> Puntos de interés</h4><ul>' +
      event.reflection.interests.map(function (interest) {
        return "<li>" + escapeHtml(interest) + "</li>";
      }).join("") + "</ul></div>" +
      '<div class="reflection-block"><h4><span>02</span> Reto personal</h4><p>' +
      escapeHtml(event.reflection.challenge) + "</p></div>" +
      '<div class="reflection-block"><h4><span>03</span> Conclusiones</h4><p>' +
      escapeHtml(event.reflection.conclusion) + "</p></div>" +
      "</div></section></article>";
  }

  function revealCards() {
    if (observer) observer.disconnect();
    const cards = timeline.querySelectorAll(".event-card");
    if (!("IntersectionObserver" in window)) {
      cards.forEach(function (card) { card.classList.add("is-visible"); });
      return;
    }
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -35px 0px" });
    cards.forEach(function (card) { observer.observe(card); });
  }

  function render() {
    const selectedType = typeFilter.value;
    const filteredEvents = events.filter(function (event) {
      return (activeDay === "all" || event.day === activeDay) &&
        (selectedType === "all" || event.type === selectedType);
    });
    visibleImages = [];
    const groups = dayOrder.map(function (day) {
      const groupEvents = filteredEvents.filter(function (event) { return event.day === day; });
      if (!groupEvents.length) return "";
      const info = dayInfo[day];
      return '<section class="day-group" aria-label="' + escapeHtml(info.label) + '">' +
        '<h3 class="day-heading">' + escapeHtml(info.heading) +
        "<span>" + String(groupEvents.length).padStart(2, "0") + " ACTIVIDADES</span></h3>" +
        groupEvents.map(function (event, index) { return renderEvent(event, index); }).join("") +
        "</section>";
    }).join("");
    timeline.innerHTML = groups;
    timeline.hidden = filteredEvents.length === 0;
    emptyState.hidden = filteredEvents.length !== 0;
    resultCount.textContent = filteredEvents.length + (filteredEvents.length === 1 ? " actividad" : " actividades");
    renderDayFilters();
    revealCards();
  }

  function showImage(index) {
    if (!visibleImages.length) return;
    activeImageIndex = (index + visibleImages.length) % visibleImages.length;
    const image = visibleImages[activeImageIndex];
    lightboxImage.src = image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = image.title + " · " + image.dayLabel;
    lightboxCount.textContent = (activeImageIndex + 1) + " / " + visibleImages.length;
  }

  dayFilters.addEventListener("click", function (event) {
    const button = event.target.closest("[data-day]");
    if (!button) return;
    activeDay = button.dataset.day;
    render();
  });
  typeFilter.addEventListener("change", render);
  document.getElementById("clear-filters").addEventListener("click", function () {
    activeDay = "all";
    typeFilter.value = "all";
    render();
  });
  timeline.addEventListener("click", function (event) {
    const button = event.target.closest("[data-gallery-index]");
    if (!button) return;
    showImage(Number(button.dataset.galleryIndex));
    lightbox.showModal();
  });
  document.getElementById("lightbox-close").addEventListener("click", function () {
    lightbox.close();
  });
  document.getElementById("lightbox-prev").addEventListener("click", function () {
    showImage(activeImageIndex - 1);
  });
  document.getElementById("lightbox-next").addEventListener("click", function () {
    showImage(activeImageIndex + 1);
  });
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") showImage(activeImageIndex - 1);
    if (event.key === "ArrowRight") showImage(activeImageIndex + 1);
  });

  render();
}());
