/* CEPAR@Tufts - shows the Google Form on add-profile.html.
   The form's link lives in js/config.js. */
(function () {
  "use strict";

  var host = document.getElementById("gform");
  if (!host) return;
  var cfg = window.CEPAR_CONFIG || {};
  var raw = (cfg.profileForm || "").trim();
  var height = parseInt(cfg.profileFormHeight, 10) || 2400;

  // Accept the normal "viewform" link and turn it into the embeddable one.
  var url = null;
  try {
    var u = new URL(raw);
    if (u.hostname === "docs.google.com" && /^\/forms\/d\/e\/[^/]+\/viewform/.test(u.pathname)) {
      u.searchParams.set("embedded", "true");
      url = u.toString();
    }
  } catch (e) {}

  var open = document.getElementById("gform-open");

  if (!url) {
    host.innerHTML =
      '<div class="gform__placeholder">' +
      '<span class="ph-tag">Placeholder</span>' +
      "<p><b>The profile form will appear here.</b></p>" +
      '<p>To connect it, paste the Google Form\'s link into <code>js/config.js</code>.' +
      (raw ? " The link there isn't a full Google Forms link (docs.google.com/forms/d/e/…/viewform)." : "") +
      "</p></div>";
    if (open) open.closest("p").hidden = true;
    return;
  }

  var frame = document.createElement("iframe");
  frame.src = url;
  frame.title = "CEPAR profile form (Google Forms)";
  frame.loading = "lazy";
  frame.style.height = height + "px";
  frame.className = "gform__frame";
  frame.textContent = "Loading…";
  host.innerHTML = "";
  host.appendChild(frame);
  if (open) open.href = raw;
})();
