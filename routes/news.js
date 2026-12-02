const express = require("express");
const router = express.Router();
router.get("/", (req, res) => res.render("news", { title: "News & Events" }));
module.exports = router;
