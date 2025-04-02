const express = require("express");
const homepageController = require("../controllers/homepageController");

const router = express.Router();

router.get("/", homepageController.getRandomBooks);

router.get("/about", homepageController.getAbout);

module.exports = router;


