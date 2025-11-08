const express = require("express");
const router = express.Router();

const gameRoutes = require("./gameRoutes");
const reviewRoutes = require("./reviewRoutes");

router.get("/", (req, res) => res.json({ message: "API funcionando :)" }));

router.use("/games", gameRoutes);
router.use("/reviews", reviewRoutes);

module.exports = router;
