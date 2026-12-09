/* CEPAR@Tufts - About page: history timeline, fellows and supporters.
   Content lives in js/content.js; this file only draws it.

   Timeline: all six years shown at once in a 3 x 2 grid (Dec 9 redesign;
   the earlier click-to-reveal version hid too much). */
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

  /* ---------- Timeline ----------
     Two rows of three cards, every year's text visible (no clicking).
     Each card's top bar steps through the palette (tl2--1 ... tl2--6). */
  var tl = document.getElementById("timeline");
  if (tl && D.timeline && D.timeline.length) {
    tl.innerHTML = D.timeline.map(function (it, i) {
      return '<li class="tl2__item tl2--' + ((i % 6) + 1) + '">' +
        (it.placeholder ? PH : "") +
        '<p class="tl2__year">' + esc(it.year) + "</p>" +
        '<h3 class="tl2__title">' + esc(it.title) + "</h3>" +
        '<p class="tl2__detail">' + esc(it.detail) + "</p></li>";
    }).join("");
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
