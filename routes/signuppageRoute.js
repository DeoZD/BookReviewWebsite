const express = require("express");
const signuppageController = require("../controllers/signuppageController");

const router = express.Router();

router.get("/", signuppageController.showSignupPage);

module.exports = router;
 
