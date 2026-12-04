/* CEPAR@Tufts - contact form.
   Messages are sent through Formspree (address set in js/config.js) to one
   inbox: TCRC, which convenes the coalition and passes each message on.
   Choosing "I am a..." travels with the message, plus a suggested person
   for TCRC to forward it to. Edit FORWARD to change those suggestions.
   With no Formspree address set, the form runs in prototype mode. */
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
  var live = !!(window.CEPAR_SEND && window.CEPAR_SEND.live);

  function update() {
    var key = sel.value;
    otherWrap.hidden = key !== "other";
    route.textContent = key ? "Messages go to TCRC, which passes them to the right person." : "";
  }

  sel.addEventListener("change", function () {
    update();
    try { history.replaceState(null, "", "?as=" + sel.value); } catch (e) {}
  });

  // Pre-select from ?as=student etc., so other pages can link straight to a group.
  var pre = new URLSearchParams(window.location.search).get("as");
  if (pre && LABELS[pre]) { sel.value = pre; update(); }

  if (live) {
    $("c-proto").hidden = true;
    $("c-done-proto").hidden = true;
    $("c-done-title").textContent = "Thanks, your message is on its way";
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

    var key = sel.value;
    var who = key === "other" && other.value.trim() ? "Other: " + other.value.trim() : LABELS[key];
    var data = new FormData(form);
    data.set("i_am_a", who);
    data.delete("i_am_a_other");
    data.append("suggested_forward_to", FORWARD[key]);
    data.append("form_type", "Contact message");
    data.append("_subject", "CEPAR website message (" + who + "): " +
      $("c-fname").value.trim() + " " + $("c-lname").value.trim());

    var btn = $("c-submit"), label = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Sending…";
    window.CEPAR_SEND(data).then(function () {
      doneMsg.textContent = live
        ? "TCRC will read it and pass it to the right person. You'll hear back at " + $("c-email").value.trim() + "."
        : "In the full site, this goes to TCRC, which passes it to the right person.";
      form.hidden = true;
      done.hidden = false;
      done.focus();
    }, function (ex) {
      btn.disabled = false;
      btn.textContent = label;
      err.textContent = "Your message wasn't sent. " + ex.message + " You can also email tcrc@tufts.edu directly.";
      err.hidden = false;
      err.focus();
    });
  });
})();
