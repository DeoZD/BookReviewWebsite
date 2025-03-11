const express = require("express");
const explorepageController = require("../controllers/explorepageController");

const router = express.Router();

router.get("/", explorepageController.explorepageController);

module.exports = router;
