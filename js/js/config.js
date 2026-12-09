/* CEPAR@Tufts - site settings.

   PROFILE FORM EMAIL (FormSubmit, formsubmit.co: free, no account)
   Every "Add or update your profile" submission is emailed to the address
   below, with the photo attached if one was chosen.

   First use: the first submission from the live site shows a FormSubmit
   page saying the form needs activating, and FormSubmit emails this
   address an "Activate Form" link. Click it once; from then on every
   submission arrives. (Check spam/quarantine for that email.)

   To change the address (e.g. to tcrc@tufts.edu for the handoff), edit it
   below, upload this file, and activate again from the new inbox.

   Optional: after activating, FormSubmit's email offers a random code you
   can paste here instead of the address, so the address isn't visible in
   the site's code.

   Leave it as "" and the form runs in prototype mode: nothing is sent, and
   the form says so. */
window.CEPAR_CONFIG = {
  profileFormEmail: "vassilovskim@gmail.com"
};

(function () {
  "use strict";
  var to = (window.CEPAR_CONFIG.profileFormEmail || "").trim().replace(/[^A-Za-z0-9@._+-]/g, "");
  window.CEPAR_FORM = {
    live: to !== "",
    action: "https://formsubmit.co/" + to
  };
})();
