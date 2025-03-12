const express = require("express");
const loginpageController = require("../controllers/loginpageController");

const router = express.Router();

router.get("/login", loginpageController.showLoginPage);

module.exports = router;
 