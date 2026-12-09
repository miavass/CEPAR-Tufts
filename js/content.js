/* CEPAR@Tufts - editable content for the About page.

   This is the ONE file to edit when supporters, fellows or the history
   timeline change. No HTML knowledge needed: copy an existing entry, change
   the text between the quotes, and keep the commas between entries.

   placeholder: true  -> shown with a "Placeholder" label until real
                         content replaces it. Delete the line once it's real.
   image: "img/..."   -> put the photo in the img/ folder and write its path.
                         Leave it as "" to show an empty photo frame.
   alt: "..."         -> one sentence describing the photo, for screen readers.
*/
(function () {
  "use strict";

  window.CEPAR_CONTENT = {

    /* ---------- History timeline ----------
       Placeholder entries drawn from CEPAR's current page. Sabrina's history
       research (directed study, Fall 2026) will replace these and add photos. */
    timeline: [
      { year: "2021", title: "The working group begins",
        image: "", alt: "",
        detail: "Tufts researchers and community partners start meeting regularly to learn about each other's work, convened by the Tisch College Community Research Center.",
        placeholder: true },
      { year: "Year TBD", title: "Recommendation papers",
        image: "", alt: "",
        detail: "The group writes two internal papers of recommendations for promoting community-engaged research at Tufts. One is still in development.",
        placeholder: true },
      { year: "Year TBD", title: "IRB recommendations",
        image: "", alt: "",
        detail: "A set of recommendations for the SBER IRB, the point at which participatory research most often stalls.",
        placeholder: true },
      { year: "2026", title: "Fall Research Forum",
        image: "img/forum-2026-panel.jpg", alt: "Four panelists at a table under a screen reading CEPAR@Tufts Forum, September 18, 2026",
        detail: "September 18, 2026: researchers give five-minute talks on a current project, then put a critical question to the room.",
        placeholder: true },
      { year: "Now", title: "Four subcommittees",
        image: "", alt: "",
        detail: "The coalition organizes its work through IRB & ethics, funding & finance, community partnerships, and campus scholar support.",
        placeholder: true }
    ],

    /* ---------- CEPAR Fellows ----------
       Sabi is collecting fellows' bio information. One entry per fellow. */
    fellows: [
      { name: "Fellow name", program: "Department or program · Year", image: "", alt: "",
        bio: "Two or three sentences about the fellow and their community-engaged work.", placeholder: true },
      { name: "Fellow name", program: "Department or program · Year", image: "", alt: "",
        bio: "Two or three sentences about the fellow and their community-engaged work.", placeholder: true },
      { name: "Fellow name", program: "Department or program · Year", image: "", alt: "",
        bio: "Two or three sentences about the fellow and their community-engaged work.", placeholder: true }
    ],

    /* ---------- Support ----------
       leaders: university leadership who have agreed to be listed.
       CEPAR is inviting leaders across Tufts to be listed here; add each one
       once they say yes. */
    leaders: [
      { name: "Office of the Provost", role: "University funding" },
      { name: "Colleen Ryan", role: "Title to confirm", placeholder: true },
      { name: "Leadership supporter", role: "Invitation pending", placeholder: true },
      { name: "Leadership supporter", role: "Invitation pending", placeholder: true }
    ],

    /* Schools, centers and departments that have given funding or
       administrative support. */
    units: [
      "Tisch College Community Research Center",
      "Tufts Springboard",
      "Tisch College of Civic Life",
      "Eliot-Pearson Department of Child Study and Human Development",
      "Department of Sociology"
    ],

    /* Individuals whose backing the coalition credits. Add a role when known. */
    people: [
      { name: "Ayanna Thomas", role: "" },
      { name: "Augusta Rohrbach", role: "" },
      { name: "Dayna Cunningham", role: "" },
      { name: "Taína McField", role: "" }
    ]
  };
})();
