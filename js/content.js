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
       From CEPAR's "CEPAR Timeline, 2021-2026" infographic (Dec 2026).
       Add a year by copying an entry. (image/alt are not shown in the
       current layout; they're kept in case photos are added back.) */
    timeline: [
      { year: "2021", title: "Springboard-funded working group",
        image: "", alt: "",
        detail: "An initial group of 15 people, focused on equity in the research process." },
      { year: "2022", title: "Understanding the Tufts landscape",
        image: "", alt: "",
        detail: "Hosted convenings, identified barriers and opportunities, and wrote papers on the IRB and on the university." },
      { year: "2023", title: "Communities of practice",
        image: "", alt: "",
        detail: "The first summer retreat and a community-of-practice series." },
      { year: "2024", title: "Growing the network",
        image: "", alt: "",
        detail: "The first Fall Forum and ongoing convenings. The network grows past 70 Tufts researchers." },
      { year: "2025", title: "Advancing institutional commitment",
        image: "img/forum-2025-discussion.jpg", alt: "Researchers and community members talking in small groups around tables at the 2025 CEPAR@Tufts forum",
        detail: "Community-engaged research appears in the Tufts strategic plan, CEPAR brings a proposal to university leadership, and the network reaches 100 researchers." },
      { year: "2026", title: "Building sustainable infrastructure",
        image: "img/forum-2026-panel.jpg", alt: "Four panelists at a table under a screen reading CEPAR@Tufts Forum, September 18, 2026",
        detail: "Startup funding from the Provost, CEPAR Fellows, the Directory, and more than 140 researchers." }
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
