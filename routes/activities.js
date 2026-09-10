const express = require("express");

const router = express.Router();


router.get("/", (req, res) => {

  res.render("activities", {
    title: "Activities",
    

  })

});


module.exports = router;
