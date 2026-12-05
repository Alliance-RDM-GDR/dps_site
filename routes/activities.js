const express = require("express");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");
const router = express.Router();

const activities = [
  { slug: "appraisal", title: "Appraisal", file: "appraisal.md", icon: "bi bi-clipboard2-check", description: "Assess research data to inform long-term retention and preservation decisions." },
  { slug: "formats", title: "File formats", file: null, icon: "bi bi-file-earmark-binary", description: "Understand file formats, characteristics and considerations for continued access." }
];

router.get("/", (req, res) => {
  res.render("activities", {
    title: "Preservation Practices",
    description: "Preservation practices help maintain the integrity, accessibility and usability of born-digital research data over time.",
    description_cycle: "Preservation considerations are relevant throughout the research data lifecycle. Decisions made during planning, collection, processing, analysis and deposit can influence the long-term usability of research data.",
    image_url: "/assets/images/research_cycle.jpg",
    activity_overview: [
      ...activities,
      { slug: "integrity", title: "Integrity monitoring", icon: "bi bi-shield-check", description: "Use regular checks to identify unexpected changes to data." },
      { slug: "metadata", title: "Metadata and documentation", icon: "bi bi-card-text", description: "Maintain the context needed to discover, interpret and reuse data." },
      { slug: "storage", title: "Storage and replication", icon: "bi bi-hdd-stack", description: "Understand storage, replication and resilience considerations." },
      { slug: "workflows", title: "Preservation workflows", icon: "bi bi-diagram-3", description: "Apply documented and repeatable preservation processes." }
    ]
  });
});

router.get("/:slug", (req, res) => {
  const activity = activities.find(p => p.slug === req.params.slug);
  if (!activity) return res.status(404).send("Practice not found");
  let content = "<p>Guidance for this topic is being developed.</p>";
  if (activity.file) {
    const filePath = path.join(__dirname, "..", "activities", activity.file);
    content = marked.parse(fs.readFileSync(filePath, "utf8"));
  }
  res.render("activities", {
    title: activity.title,
    description: activity.description,
    activity: { ...activity, content }
  });
});

module.exports = {
  router,
  activities
};
