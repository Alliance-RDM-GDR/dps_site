const express = require("express");

const router = express.Router();


router.get("/", (req, res) => {

  res.render("about-us", {
    title: "About Us",
    
    about_us:"Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in",

    team: [
      {
        name: "Team",
        description: "Description of the second objective."
      },
    ],

    description: "Digital Preservation Services is responsible for developing strategies and enacting activities that contribute to the long-term access and reuse of datasets. The service is also responsible for determining long-term retention of datasets through the application of appraisal and reappraisal strategies and deaccession workflows. Digital Preservation Services is responsible for identifying gaps and areas of improvement in an effort to develop more robust and efficient activities to ensure long-term access and reuse of the data.",

    // mandate_highlights: [
    //   {
    //     title: "Appraisal"
    //   },
    //   {
    //     title: "Continued Access"
    //   },
    //   {
    //     title: "Data Reuse"
    //   },
    //   {
    //     title: "Deaccession"
    //   },
    // ],

    governance: [
      {
        title: "Governance",
        image_url: "../assets/governance.png",
      },
    ],
    overview: [
      {
        name:"Mission",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.\n Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum",

      },
    ],

    objectives: [
      {
        name: "Advocacy",
        description: [
          "Advocacy and Outreach",
          "Collaboration and Community",
          "Service Support and Improvements",
          "Transparency"
        ],
        bullets: true
      },
      {
        name: "Collaboration",
        description: [
          "Advocacy and Outreach",
          "Collaboration and Community",
          "Service Support and Improvements",
          "Transparency"
        ],
        bullets: true
      },
      {
        name: "Improvement",
        description: [
          "Advocacy and Outreach",
          "Collaboration and Community",
          "Service Support and Improvements",
          "Transparency"
        ],
        bullets: true
      },
      {
        name: "Transparency",
        description: [
          "Advocacy and Outreach",
          "Collaboration and Community",
          "Service Support and Improvements",
          "Transparency"
        ],
        bullets: true
      },
    ],
    
    team:  [
    {
        name: "Team",
        description: [
          "Maaike Bos, Digital Preservation Analyst",
          "Amanda Tomé, Digital Preservation Coordinator",
        ],
        bullets: true,
      },
    ]
  });

});


module.exports = router;
