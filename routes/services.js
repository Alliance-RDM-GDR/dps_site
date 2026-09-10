const express = require("express");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const router = express.Router();

// -------------------------
// Service definitions
// -------------------------

const services = [
  {
    slug: "d2dp",
    title: "Direct-to-Digital Preservation",
    file: "d2dp.md",
  },
  {
    slug: "consulting",
    title: "Consulting",
    file: "consulting.md",
  },
  {
    slug: "service-overview",
    title: "Service Overview",
    file: "service-overview.md",
  },
];

// -------------------------
// Services landing page
// -------------------------

router.get("/", (req, res) => {
  res.redirect("/services/d2dp");
});

// -------------------------
// Display selected service
// -------------------------

router.get("/:slug", (req, res) => {

  const service = services.find(
    p => p.slug === req.params.slug
  );

  if (!service) {
    return res.status(404).send("Service not found");
  }

  const filePath = path.join(
    __dirname,
    "..",
    "services",
    service.file
  );

  const markdown = fs.readFileSync(filePath, "utf8");

  const content = marked.parse(markdown);

  // const navigation = services.map(p => ({
  //   ...p,
  //   active: p.slug === service.slug
  // }));

  res.render("services", {
    title: "Services",

    description: "Prow scuttle parrel provost Sail ho shrouds spirits boom mizzenmast yardarm. Pinnace holystone mizzenmast quarter crow's nest nipperkin grog yardarm hempen halter furl. Swab barque interloper chantey doubloon starboard grog black jack gangway rutters. Deadlights jack lad schooner scallywag dance the hempen jig carouser broadside cable strike colors. Bring a spring upon her cable holystone blow the man down spanker Shiver me timbers to go on account lookout wherry doubloon chase. Belay yo-ho-ho keelhaul squiffy black spot yardarm spyglass sheet transom heave to.",

    services_cards: [
      {
        name: "D2DP",
        description: "I have datasets that are published in a repository but the repository doesn't have a preservation component.",
        button_text: "Some Text",
        slug:"d2dp",
      },
      {
        name: "Consulting",
        description: "Some text goes here",
        button_text: "Consulting",
        slug:"consulting",
      },
      {
        name: "Service Overview",
        description: "Some text goes here",
        button_text: "Some Text",
        slug: "service-overview",
      },
    ],


    // services: navigation,

    service: {
      ...service,
      content
    }
  });
});

module.exports = router;
