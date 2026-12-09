/* CEPAR@Tufts - add or update a profile (add-profile.html).
   Submissions are emailed through FormSubmit to the address in
   js/config.js, for TCRC to review before the directory data is updated.
   ?mode=edit opens in "update" mode; ?mode=edit&id=<person> preselects them. */
(function () {
  "use strict";

  var C = window.CEPAR;
  var form = document.getElementById("pform");
  var MAX_TOPICS = 5;
  var MAX_PHOTO = 5 * 1024 * 1024;
  var OPEN = ["Co-investigators", "Student researchers", "New community partnerships"];

  function $(id) { return document.getElementById(id); }

  function checks(hostId, name, options) {
    var host = $(hostId);
    options.forEach(function (o) {
      var l = document.createElement("label");
      l.className = "opt opt--chip";
      var i = document.createElement("input");
      i.type = "checkbox"; i.name = name; i.value = o;
      l.appendChild(i);
      l.appendChild(document.createTextNode(" " + o));
      host.appendChild(l);
    });
  }
  checks("k-topics", "topics", C.keywords.topics);
  checks("k-methods", "methods", C.keywords.methods);
  checks("k-open", "open", OPEN);

  // Schools and the "which profile is yours" list come from the directory data.
  var schools = [];
  C.people.forEach(function (p) { if (schools.indexOf(p.school) === -1) schools.push(p.school); });
  schools.sort().forEach(function (s) {
    var o = document.createElement("option"); o.value = s; o.textContent = s; $("f-school").appendChild(o);
  });
  C.people.slice().sort(function (a, b) { return a.name.localeCompare(b.name); }).forEach(function (p) {
    var o = document.createElement("option"); o.value = p.id; o.textContent = p.name; $("pick").appendChild(o);
  });

  // Cap topics at five.
  $("k-topics").addEventListener("change", function () {
    var boxes = form.querySelectorAll('input[name="topics"]');
    var n = form.querySelectorAll('input[name="topics"]:checked').length;
    boxes.forEach(function (b) { b.disabled = !b.checked && n >= MAX_TOPICS; b.parentNode.classList.toggle("opt--off", b.disabled); });
  });

  // Character counter.
  function count() {
    var left = 160 - $("f-blurb").value.length;
    $("c-blurb").textContent = left + (left === 1 ? " character left" : " characters left");
  }
  $("f-blurb").addEventListener("input", count);

  // New vs. update.
  function setMode(mode) {
    $("pick-wrap").hidden = mode !== "edit";
    $("submit-btn").textContent = mode === "edit" ? "Submit changes for review" : "Submit for review";
  }
  form.querySelectorAll('input[name="mode"]').forEach(function (r) {
    r.addEventListener("change", function () { setMode(r.value); });
  });

  function setChecked(name, values) {
    form.querySelectorAll('input[name="' + name + '"]').forEach(function (b) { b.checked = values.indexOf(b.value) !== -1; });
    $("k-topics").dispatchEvent(new Event("change"));
  }

  // Supporters skip the research-specific fields.
  function setInvolvement(v) {
    var sup = v === "Supports this work";
    form.querySelectorAll('input[name="involvement"]').forEach(function (r) { r.checked = r.value === v; });
    $("research-only").hidden = sup;
    $("showcase-set").hidden = sup;
    $("work-legend").textContent = sup ? "Your support" : "Your work";
    $("blurb-label").textContent = sup ? "One line about how you support this work" : "One line about your work";
  }
  form.querySelectorAll('input[name="involvement"]').forEach(function (r) {
    r.addEventListener("change", function () { setInvolvement(r.value); });
  });

  $("pick").addEventListener("change", function () {
    var p = C.byId(this.value);
    if (!p) return;
    setInvolvement(p.involvement);
    $("f-name").value = p.name;
    $("f-title").value = p.role;
    $("f-school").value = p.school;
    $("f-blurb").value = p.blurb.slice(0, 160);
    $("f-partners").value = p.partner;
    setChecked("topics", p.topics);
    setChecked("methods", p.methods);
    setChecked("open", p.open);
    count();
  });

  // Photo: type and size check, preview.
  $("f-photo").addEventListener("change", function () {
    var file = this.files && this.files[0];
    clearError(this);
    $("photo-preview").hidden = true;
    if (!file) return;
    if (["image/png", "image/jpeg"].indexOf(file.type) === -1) {
      showError(this, "Please choose a PNG or JPEG image.");
      this.value = ""; return;
    }
    if (file.size > MAX_PHOTO) {
      showError(this, "That image is over 5 MB. Please choose a smaller one.");
      this.value = ""; return;
    }
    $("photo-img").src = URL.createObjectURL(file);
    $("photo-preview").hidden = false;
  });
  $("photo-remove").addEventListener("click", function () {
    $("f-photo").value = ""; $("photo-preview").hidden = true; $("f-photo").focus();
  });

  // Showcase reveal.
  $("f-showcase").addEventListener("change", function () {
    $("showcase-wrap").hidden = !this.checked;
    this.setAttribute("aria-expanded", this.checked ? "true" : "false");
  });

  // Validation.
  function showError(input, msg) {
    clearError(input);
    var p = document.createElement("p");
    p.className = "ferr"; p.id = input.id + "-err"; p.textContent = msg;
    input.setAttribute("aria-invalid", "true");
    input.setAttribute("aria-describedby", ((input.getAttribute("aria-describedby") || "") + " " + p.id).trim());
    input.closest(".field").appendChild(p);
  }
  function clearError(input) {
    var old = $(input.id + "-err");
    if (old) old.remove();
    input.removeAttribute("aria-invalid");
    var d = (input.getAttribute("aria-describedby") || "").split(" ").filter(function (x) { return x && x !== input.id + "-err"; });
    if (d.length) input.setAttribute("aria-describedby", d.join(" ")); else input.removeAttribute("aria-describedby");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var problems = [];
    var mode = form.querySelector('input[name="mode"]:checked').value;
    [["f-name", "Enter your full name."],
     ["f-email", "Enter your Tufts email."],
     ["f-blurb", "Write one line about your work."]].forEach(function (r) {
      var el = $(r[0]); clearError(el);
      if (!el.value.trim()) { showError(el, r[1]); problems.push({ el: el, msg: r[1] }); }
    });
    var em = $("f-email");
    if (em.value.trim() && !/@(\w+\.)*tufts\.edu$/i.test(em.value.trim())) {
      var m = "Use your @tufts.edu address so we can confirm it's you.";
      showError(em, m); problems.push({ el: em, msg: m });
    }
    var pick = $("pick"); clearError(pick);
    if (mode === "edit" && !pick.value) {
      showError(pick, "Choose which profile is yours."); problems.unshift({ el: pick, msg: "Choose which profile is yours." });
    }
    ["f-l1", "f-l2"].forEach(function (id) {
      var el = $(id); clearError(el);
      if (el.value.trim() && !/^https?:\/\/\S+\.\S+/.test(el.value.trim())) {
        showError(el, "Links need to start with https://"); problems.push({ el: el, msg: "Links need to start with https://" });
      }
    });

    var box = $("form-errors");
    if (problems.length) {
      box.innerHTML = "<p><b>Please fix " + (problems.length === 1 ? "1 thing" : problems.length + " things") + " before submitting:</b></p><ul>" +
        problems.map(function (p) { return '<li><a href="#' + p.el.id + '">' + C.esc(p.msg) + "</a></li>"; }).join("") + "</ul>";
      box.hidden = false;
      box.focus();
      return;
    }
    box.hidden = true;

    // Send by email through FormSubmit (js/config.js) as a normal form
    // submit: the browser goes to FormSubmit, which emails the answers and
    // sends the person back here (?sent=...). No background request, so no
    // cross-site (CORS) errors. A chosen photo goes as an attachment.
    var cfg = window.CEPAR_FORM || {};
    var done = function () {
      form.hidden = true;
      showDone(mode);
    };
    if (!cfg.live) { done(); return; }

    var who = $("f-name").value.trim();
    function hidden(name, value) {
      var el = form.querySelector('input[type="hidden"][name="' + name + '"]');
      if (!el) {
        el = document.createElement("input");
        el.type = "hidden";
        el.name = name;
        form.appendChild(el);
      }
      el.value = value;
    }
    hidden("_subject", (mode === "edit" ? "CEPAR profile update: " : "New CEPAR profile: ") + who);
    hidden("_template", "table");
    hidden("_captcha", "false");
    hidden("form_type", mode === "edit" ? "Profile update" : "New profile");
    var back = new URL(window.location.href);
    back.search = "?sent=" + (mode === "edit" ? "edit" : "new");
    back.hash = "";
    hidden("_next", back.toString());
    if (mode === "edit" && pick.value) {
      var existing = C.byId(pick.value);
      hidden("existing_profile_name", existing ? existing.name : pick.value);
    }
    var photo = $("f-photo");
    if (photo.files.length) { photo.name = "attachment"; } else { photo.disabled = true; }

    var btn = $("submit-btn");
    btn.disabled = true;
    btn.textContent = "Sending…";
    form.action = cfg.action;
    form.method = "POST";
    form.enctype = "multipart/form-data";
    form.submit();
  });

  function showDone(mode) {
    $("done-msg").textContent = mode === "edit"
      ? "Your changes will be reviewed before your profile is updated. Your current profile stays up in the meantime."
      : "It will be reviewed before it appears in the directory. If anything needs checking, you'll get an email.";
    $("done").hidden = false;
    $("done").focus();
  }

  // Live sending vs prototype mode: adjust the wording so it's never misleading.
  if (window.CEPAR_FORM && window.CEPAR_FORM.live) {
    $("proto-note").hidden = true;
    $("done-proto").hidden = true;
  }

  // Back from FormSubmit after a successful send.
  var sent = new URLSearchParams(window.location.search).get("sent");
  if (sent === "new" || sent === "edit") {
    form.hidden = true;
    $("proto-note").hidden = true;
    $("done-proto").hidden = true;
    showDone(sent);
  }

  // Error summary links move focus to the field.
  $("form-errors").addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    var el = $(a.getAttribute("href").slice(1));
    if (el) el.focus();
  });

  // Arriving from "Update this profile" or ?mode=edit.
  try {
    var q = new URLSearchParams(window.location.search);
    if (q.get("mode") === "edit") {
      form.querySelector('input[name="mode"][value="edit"]').checked = true;
      setMode("edit");
      if (q.get("id") && C.byId(q.get("id"))) {
        $("pick").value = q.get("id");
        $("pick").dispatchEvent(new Event("change"));
      }
    }
  } catch (err) { /* no-op */ }
  count();
})();
