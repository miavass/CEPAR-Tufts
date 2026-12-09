/* CEPAR@Tufts - contact form ("I am a..." + message).
   Sent by email through FormSubmit to the same address as the profile form
   (js/config.js), as a normal form submit: the browser goes to FormSubmit,
   which emails the message and sends the person back here (?sent=1).
   The "I am a..." choice goes in the subject line, plus a suggested person
   to forward it to. Edit FORWARD to change those suggestions.
   With no address in js/config.js, the form runs in prototype mode. */
(function () {
  "use strict";

  var form = document.getElementById("contact-form-el");
  if (!form) return;

  var LABELS = {
    researcher: "Researcher", faculty: "Faculty member", partner: "Community partner",
    student: "Student", funder: "Funder", other: "Other"
  };
  var FORWARD = {
    researcher: "Anjuli Fahlberg (participatory methods, connecting with others)",
    faculty: "Elaine Donnelly (coalition membership)",
    partner: "TCRC partnerships",
    student: "TCRC",
    funder: "Elaine Donnelly (the research center's work)",
    other: "TCRC"
  };

  function $(id) { return document.getElementById(id); }
  var sel = $("c-as"), otherWrap = $("c-other-wrap"), other = $("c-other");
  var route = $("c-route"), err = $("c-error"), done = $("c-done"), doneMsg = $("c-done-msg");
  var cfg = window.CEPAR_FORM || {};
  var live = !!cfg.live;

  function update() {
    var key = sel.value;
    otherWrap.hidden = key !== "other";
    route.textContent = key ? "Messages go to TCRC, which passes them to the right person." : "";
  }
  sel.addEventListener("change", update);

  // Pre-select from ?as=student etc., so other pages can link straight to a group.
  var params = new URLSearchParams(window.location.search);
  var pre = params.get("as");
  if (pre && LABELS[pre]) { sel.value = pre; update(); }

  function showDone(sentForReal) {
    form.hidden = true;
    $("c-proto").hidden = true;
    $("c-done-proto").hidden = sentForReal;
    $("c-done-title").textContent = sentForReal ? "Thanks, your message is on its way" : "Thanks, your message is ready to send";
    doneMsg.textContent = sentForReal
      ? "TCRC will read it and pass it to the right person."
      : "In the full site, this goes to TCRC, which passes it to the right person.";
    done.hidden = false;
    done.focus();
  }

  if (live) $("c-proto").hidden = true;

  // If someone comes back with the Back button, make the form usable again.
  window.addEventListener("pageshow", function () {
    sel.disabled = false;
    other.disabled = false;
    $("c-submit").disabled = false;
    $("c-submit").textContent = "Send message";
  });

  // Back from FormSubmit after a successful send.
  if (params.get("sent") === "1") showDone(true);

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

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var bad = [];
    ["c-fname", "c-lname", "c-email", "c-as", "c-msg"].forEach(function (id) {
      var el = $(id);
      var ok = el.value.trim() !== "" && (el.type !== "email" || /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(el.value.trim()));
      el.setAttribute("aria-invalid", ok ? "false" : "true");
      if (!ok) bad.push(el);
    });
    if (bad.length) {
      err.textContent = "Please fill in every field" +
        ($("c-email").getAttribute("aria-invalid") === "true" ? " and check your email address" : "") + ".";
      err.hidden = false;
      bad[0].focus();
      return;
    }
    err.hidden = true;
    if (!live) { showDone(false); return; }

    var key = sel.value;
    var who = key === "other" && other.value.trim() ? "Other: " + other.value.trim() : LABELS[key];
    hidden("_subject", "CEPAR website message (" + who + "): " + $("c-fname").value.trim() + " " + $("c-lname").value.trim());
    hidden("_template", "table");
    hidden("_captcha", "false");
    hidden("form_type", "Contact message");
    hidden("suggested_forward_to", FORWARD[key]);
    var back = new URL(window.location.href);
    back.search = "?sent=1";
    back.hash = "";
    hidden("_next", back.toString());
    // Send the readable role ("Community partner") rather than the code ("partner").
    hidden("i_am", who);
    sel.disabled = true;
    if (key !== "other") other.disabled = true;

    var btn = $("c-submit");
    btn.disabled = true;
    btn.textContent = "Sending…";
    form.action = cfg.action;
    form.method = "POST";
    form.submit();
  });
})();
