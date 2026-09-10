const express = require("express");

const router = express.Router();


router.get("/", (req, res) => {

  res.render("home", {
    title: "Home",
    header: "Digital Preservation Services",
    tag_line: "Providing access to date over time",
    buttons: [
      {
        url: "/mandate",
        text: "About Us"

      },
      {
        url: "/services",
        text: "Services"

      },
      {
        url: "/contact",
        text: "Get In Touch"

      },
    ],
    elevator: "Digital Preservation Services provides long-term stewardship for research data, ensuring they remain authentic, accessible, understandable, and reusable over time. The Service combines trusted preservation workflows, secure storage, integrity monitoring, rich metadata, and preservation planning to safeguard research outputs against technological change and data loss, supporting open science, reproducibility, and the enduring value of Canada's research.",

    activity_overview: [
      {
        title: "Integrity Monitoring",
        icon: "bi bi-check-square",
        description: "Regular checks ensure that your data remains unchanged.",
      },
      {
        title: "Preservation Workflows",
        icon: "bi bi-list-task",
        description: "Implementation of trusted workflows for consistency.",
      },
      {
        title: "Secure Storage",
        icon: "bi bi-archive",
        description: "Secure storage protects against unauthorized access.",
      },
      {
        title: "Storage Replication",
        icon: "bi bi-copy",
        description: "Multiple copies protect against loss and system failure.",
      },
    ],

    button_activity: [
      {
        url: "/",
        text: "Learn about activities",
      },
    ],
    cycle: [
      {
        title: "Preservation Occurs...",
        image_url: "../assets/research_cycle.jpg",
        text: [
          "Advocacy and Outreach",
          "Collaboration and Community",
          "Service Support and Improvements",
          "Transparency"
        ],bullets: true
      },
    ],
    service_overview: [
      {
        title: "Direct-to-Digital Preservation (D2DP)",
        icon: "bi bi-signpost",
        description: "Regular checks ensure that your data remains unchanged.",
      },
      {
        title: "Consultancy",
        icon: "bi bi-question-square",
        description: "Secure storage protects against unauthorized access.",
      },
      {
        title: "Service Overview",
        icon: "bi bi-easel",
        description: "Multiple copies protect against loss and system failure.",
      },
    ],

    activity_overview: [
      {
        title: "Integrity Monitoring",
        icon: "bi bi-check-square",
        description: "Regular checks ensure that your data remains unchanged.",
      },
      {
        title: "Preservation Workflows",
        icon: "bi bi-list-task",
        description: "Implementation of trusted workflows for consistency.",
      },
      {
        title: "Secure Storage",
        icon: "bi bi-archive",
        description: "Secure storage protects against unauthorized access.",
      },
      {
        title: "Storage Replication",
        icon: "bi bi-copy",
        description: "Multiple copies protect against loss and system failure.",
      },
    ],

    button_activity: [
      {
        url: "/",
        text: "Learn about activities",
      },
    ],
    profile: [
      {
        title: "Services",
        image_url: "https://placehold.co/600x400",
        description: "Chocolate cake chocolate cotton candy gingerbread sweet cookie jelly-o.",
      },
      {
        title: "Resources",
        image_url: "https://placehold.co/600x400",
        description: "Chocolate cake chocolate cotton candy gingerbread sweet cookie jelly-o.",
      },
      {
        title: "Activities",
        image_url: "https://placehold.co/600x400",
        description: "Chocolate cake chocolate cotton candy gingerbread sweet cookie jelly-o.",
      },
      // {
      //   title: "Policies",
      //   image_url: "https://placehold.co/600x400",
      //   description: "Chocolate cake chocolate cotton candy gingerbread sweet cookie jelly-o.",
      // },
    ],
    rdm: [
      {
        // title: "DMP Assistant",
        image_url: "../assets/DMP-PGD_logo_english.png",
      },
      {
        // title: "FRDR",
        image_url: "../assets/FRDR_acronym_english_centered.png",
      },
      {
        // title: "Lunaris",
        image_url: "../assets/LUNARIS_logo_centered.png",
      }
    ]

  });

});


module.exports = router;
