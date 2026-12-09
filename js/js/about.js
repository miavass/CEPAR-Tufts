/* CEPAR@Tufts - About page: history timeline, fellows and supporters.
   Content lives in js/content.js; this file only draws it.

   Timeline interaction: Sabi's idea was "details on hover". Hover alone
   fails on phones (no hover) and for keyboard users, so details open on
   hover, on tap/click and on keyboard focus. The last tapped or focused
   year stays open; hovering previews another without losing it. */
(function () {
  "use strict";

  var D = window.CEPAR_CONTENT;
  if (!D) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  var SKIP = ["of", "the", "and", "for"];
  function initials(name) {
    return name.split(/[\s-]+/).filter(function (w) { return w && SKIP.indexOf(w.toLowerCase()) === -1; })
      .map(function (w) { return w[0]; }).slice(0, 2).join("").toUpperCase();
  }
  function photo(item, label, cls) {
    if (item.image) {
      return '<img class="' + cls + '" src="' + esc(item.image) + '" alt="' + esc(item.alt || "") + '">';
    }
    return '<span class="' + cls + ' photo-frame" aria-hidden="true"><span>' + esc(label) + "</span></span>";
  }
  var PH = '<span class="ph-tag">Placeholder</span>';

  /* ---------- Timeline ---------- */
  var tl = document.getElementById("timeline");
  if (tl && D.timeline && D.timeline.length) {
    var items = D.timeline;
    var html = '<ol class="tl__track">';
    items.forEach(function (it, i) {
      html += '<li><button type="button" class="tl__item" data-i="' + i + '" aria-controls="tl-detail" aria-pressed="false">' +
        '<span class="tl__year">' + esc(it.year) + "</span>" +
        photo(it, "Photo", "tl__img") +
        '<span class="tl__title">' + esc(it.title) + "</span>" +
        "</button></li>";
    });
    html += '</ol><div class="tl__detail" id="tl-detail" aria-live="polite"></div>';
    tl.innerHTML = html;

    var buttons = tl.querySelectorAll(".tl__item");
    var detail = document.getElementById("tl-detail");
    var pinned = 0;

    function show(i) {
      var it = items[i];
      detail.innerHTML = (it.placeholder ? PH : "") +
        '<p class="tl__detail-year">' + esc(it.year) + "</p>" +
        "<h3>" + esc(it.title) + "</h3><p>" + esc(it.detail) + "</p>";
      Array.prototype.forEach.call(buttons, function (b, j) {
        b.classList.toggle("is-active", j === i);
      });
    }
    function pin(i) {
      pinned = i;
      Array.prototype.forEach.call(buttons, function (b, j) {
        b.setAttribute("aria-pressed", j === i ? "true" : "false");
      });
      show(i);
    }

    Array.prototype.forEach.call(buttons, function (b, i) {
      b.addEventListener("click", function () { pin(i); });
      b.addEventListener("focus", function () { pin(i); });
      b.addEventListener("mouseenter", function () { show(i); });
      b.addEventListener("mouseleave", function () { show(pinned); });
      b.addEventListener("keydown", function (e) {
        var to = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
        if (to === null || to < 0 || to >= buttons.length) return;
        e.preventDefault();
        buttons[to].focus();
      });
    });
    pin(0);
  }

  /* ---------- Fellows ---------- */
  var fg = document.getElementById("fellows-grid");
  if (fg && D.fellows) {
    fg.innerHTML = D.fellows.map(function (f) {
      return '<article class="fellow' + (f.placeholder ? " is-ph" : "") + '">' +
        photo(f, "Photo", "fellow__img") +
        '<div class="fellow__body">' + (f.placeholder ? PH : "") +
        "<h3>" + esc(f.name) + "</h3>" +
        '<p class="fellow__program">' + esc(f.program) + "</p>" +
        "<p>" + esc(f.bio) + "</p></div></article>";
    }).join("");
  }

  /* ---------- Supporters ---------- */
  function supporterCards(list) {
    return list.map(function (s) {
      return '<li class="supporter' + (s.placeholder ? " is-ph" : "") + '">' +
        '<span class="supporter__avatar" aria-hidden="true">' + (s.placeholder && s.role === "Invitation pending" ? "+" : esc(initials(s.name))) + "</span>" +
        "<span><b>" + esc(s.name) + "</b>" +
        (s.role ? '<span class="supporter__role">' + esc(s.role) + "</span>" : "") +
        "</span></li>";
    }).join("");
  }
  var lead = document.getElementById("leaders");
  if (lead && D.leaders) lead.innerHTML = supporterCards(D.leaders);
  var ppl = document.getElementById("supporters");
  if (ppl && D.people) ppl.innerHTML = supporterCards(D.people);
  var units = document.getElementById("units");
  if (units && D.units) units.innerHTML = D.units.map(function (u) { return "<li>" + esc(u) + "</li>"; }).join("");
})();
