/* CEPAR@Tufts - site settings.

   PROFILE FORM EMAIL (FormSubmit, formsubmit.co: free, no account)
   Every "Add or update your profile" submission is emailed to the address
   below, with the photo attached if one was chosen.

   First use: the first submission sends a confirmation email to this
   address. Click the link in it once, then every submission arrives.
   (That first submission shows an error on the site until it's confirmed.)

   To change the address (e.g. to tcrc@tufts.edu for the handoff), edit it
   below, upload this file, and confirm again from the new inbox.

   Optional: after confirming, FormSubmit's email offers a random code you
   can paste here instead of the address, so the address isn't visible in
   the site's code.

   Leave it as "" and the form runs in prototype mode: nothing is sent, and
   the form says so. */
window.CEPAR_CONFIG = {
  profileFormEmail: "Mia.Vassilovski@tufts.edu"
};

/* Sends a form's fields to FormSubmit. Returns a Promise that resolves when
   FormSubmit accepts it and rejects with a readable message otherwise.
   CEPAR_SEND.live tells pages whether real sending is switched on. */
(function () {
  "use strict";
  var to = (window.CEPAR_CONFIG.profileFormEmail || "").trim();
  var live = to !== "";
  // Plain address (or FormSubmit's random code), as FormSubmit's examples use it.
  var url = "https://formsubmit.co/ajax/" + to.replace(/[^A-Za-z0-9@._+-]/g, "");

  function send(data) {
    if (!live) return Promise.resolve({ prototype: true });
    data.append("_template", "table");
    data.append("_captcha", "false");
    return fetch(url, {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" }
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        var ok = r.ok && String(j.success) === "true";
        if (ok) return { sent: true };
        var msg = j.message || "";
        if (/activat|confirm/i.test(msg)) {
          msg = "This form isn't switched on yet: check the inbox it sends to for FormSubmit's confirmation email.";
        }
        throw new Error(msg || "The form service didn't accept the submission (error " + r.status + ").");
      });
    }, function () {
      throw new Error("Couldn't reach the form service. Check your connection and try again.");
    });
  }

  window.CEPAR_SEND = send;
  window.CEPAR_SEND.live = live;
})();
