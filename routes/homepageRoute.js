const express = require("express");
const homepageController = require("../controllers/homepageController");

const router = express.Router();

router.get("/", homepageController.getRandomBooks);

module.exports = router;
