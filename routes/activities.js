const express = require("express");
const fs = require("fs");
const path = require("path");
const { marked } = require("marked");

const router = express.Router();
// -------------------------
// Service definitions
// -------------------------

const activities = [
  {
    slug: "appraisal",
    title: "Appraisal",
    file: "appraisal.md",
  },
  {
    slug: "formats",
    title: "Formats",
    file: "formats.md",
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
  res.redirect("/activities/appraisal");
});

// -------------------------
// Display selected service
// -------------------------

router.get("/:slug", (req, res) => {

  const activity = activities.find(
    p => p.slug === req.params.slug
  );

  if (!activity) {
    return res.status(404).send("Service not found");
  }

  const filePath = path.join(
    __dirname,
    "..",
    "activities",
    activity.file
  );

  const markdown = fs.readFileSync(filePath, "utf8");

  const content = marked.parse(markdown);
  
  res.render("activities", {
    title: "Activities",

    description: "Include text here....",
    description_cycle:"Preservation activities occur before data is deposited in a repository. Decisions made throughout a research project can effect the long-term reuse of data.",
    image_url: "../assets/images/research_cycle.jpg",

    cycle: [
      {
        name:"Preservation Considerations",
        description: [
          "Plan: Data preservation plan: Identify retention, storage, metadata, preservation requirements, formats…​",
          "Collect: Capture technical and descriptive metadata​",
          "Process: Document data transformation and cleaning​",
          "Analysis: Documentation to understand how to reproduce analysis (code, software, version info)",
          "Deposit: Deposit in trusted repository with a preservation policy​.",
          "Preserve: Format monitoring, integrity checking, migrations​.",
          "Reuse: Documentation, metadata, provenance and accessible formats​"
        ],
        bullets: true
      }
    ],
    activity_overview: [
      {
        title: "Appraisal",
        icon: "bi bi-clipboard2-check",
        description: "Evaluate datasets for long-term preservation.",
        slug:"appraisal",
        button_text:"Learn about appraisal",
      },
      {
        title: "Format Migration",
        icon: "bi bi-arrow-left-right",
        description: "Migration or normalization of files when possible to help with long-term access.",
        slug:"formats",
        button_text:"Learn about formats",
      },
      {
        title: "Integrity Monitoring",
        icon: "bi bi-check-square",
        description: "Regular checks ensure that your data remains unchanged.",
        slug:"integrity",
        button_text:"Learn about intergrity",
      },
      {
        title: "Metadata",
        icon: "bi bi-info-circle",
        description: "Regular checks ensure that your data remains unchanged.",
        slug:"/metadata",
        button_text:"Learn about metadata",
      },
      {
        title: "Service Benchmarking",
        icon: "bi bi-card-checklist",
        description: "Regular review of gaps in the Service and user needs.",
        slug:"/benchmarking",
        button_text:"Learn about benchmarking",
      },
      {
        title: "Secure Storage",
        icon: "bi bi-archive",
        description: "Secure storage protects against unauthorized access.",
        slug:"/storage",
        button_text:"Learn about storage",
      },
      {
        title: "Storage Replication",
        icon: "bi bi-copy",
        description: "Multiple copies protect against loss and system failure.",
        slug:"/replication",
        button_text:"Learn about replication",
      },
      {
        title: "Preservation Workflows",
        icon: "bi bi-list-task",
        description: "Implementation of trusted workflows for consistency.",
        slug:"/workflows",
        button_text:"Learn about workflows",
      },
      
    ],

    activity: {
      ...activity,
      content
    }
  });
});

module.exports = router;
