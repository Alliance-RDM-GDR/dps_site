const express = require("express");

const router = express.Router();


router.get("/", (req, res) => {

  res.render("resources", {
    title: "Resources",
    
    primers: [
      {
      name: "Learn About Preservation",
      description: [
          "Advocacy and Outreach",
          "Collaboration and Community",
          "Service Support and Improvements",
          "Transparency"
        ],
        bullets: true     
      },
      {
      name: "For Researchers",
      description: [
          "Digital Preservation Basics",
          "Data Retention for Researchers",
          "Format Guidance",
        ],
        bullets: true     
      },
    ]
  })
});
module.exports = router;
