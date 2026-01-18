const express = require("express");
const Project = require("../models/Project");

const router = express.Router();

router.get("/", (req, res) => {
  res.json({ message: "Project routes working" });
});

module.exports = router;
