const express = require("express");

const router = express.Router();


router.get("/", (req, res) => {

  res.render("services", {
    title: "Services",
    
    description: "Prow scuttle parrel provost Sail ho shrouds spirits boom mizzenmast yardarm. Pinnace holystone mizzenmast quarter crow's nest nipperkin grog yardarm hempen halter furl. Swab barque interloper chantey doubloon starboard grog black jack gangway rutters. Deadlights jack lad schooner scallywag dance the hempen jig carouser broadside cable strike colors. Bring a spring upon her cable holystone blow the man down spanker Shiver me timbers to go on account lookout wherry doubloon chase. Belay yo-ho-ho keelhaul squiffy black spot yardarm spyglass sheet transom heave to.",
    services: [
      {
       name: "Direct-to-Digital Preservation (D2DP)",
       description: "Direct-to-Digital Preservation (D2DP) service allows authorized and pre-approved research groups and organizations to push datasets directly to the DPS pre-ingest staging area without undergoing deposit to a DRAC supported repository.\n Approval to use the service is required. The approval processed involves completing an application form and consulting with members of the DPS Team" 
      },
      {
       name: "Consulting",
       description: "Some text goes here" 
      },
    ], 

  });

});


module.exports = router;
