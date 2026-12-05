const express = require("express");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");
const router = express.Router();

const services = [
  { slug: "d2dp", title: "Direct-to-Digital Preservation", file: "d2dp.md", name: "Direct-to-Digital Preservation (D2DP)", icon: "bi bi-database-check", description: "Preservation support for research datasets deposited in repositories without a dedicated preservation component.", button_text: "Explore D2DP" },
  { slug: "consulting", title: "Consultation", file: "consulting.md", name: "Consultation", icon: "bi bi-chat-square-text", description: "Discuss digital preservation questions, requirements and possible approaches with the team.", button_text: "Learn more" },
  { slug: "service-overview", title: "Service Overview", file: "service-overview.md", name: "Service overview", icon: "bi bi-grid-1x2", description: "Learn about the service, its scope and the preservation activities it supports.", button_text: "View overview" }
];

router.get("/", (req, res) => {
  res.render("services", {
    title: "Services",
    description: "Digital Preservation Services provides guidance and support for the long-term integrity, accessibility and reuse of born-digital research data.",
    services_cards: services
  });
});

router.get("/:slug", (req, res) => {
  const service = services.find(item => item.slug === req.params.slug);
  if (!service) return res.status(404).send("Service not found");
  const filePath = path.join(__dirname, "..", "services", service.file);
  const markdown = fs.readFileSync(filePath, "utf8");
  res.render("services", {
    title: service.title,
    description: "Explore this Digital Preservation Services offering.",
    service: { ...service, content: marked.parse(markdown) }
  });
});

module.exports = {
  router,
  services
};
