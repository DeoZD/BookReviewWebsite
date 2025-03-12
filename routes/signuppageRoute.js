const express = require("express");
const signuppageController = require("../controllers/signuppageController");

const router = express.Router();

router.get("/signup", signuppageController.showSignupPage);

module.exports = router;
 