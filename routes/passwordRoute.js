const express = require("express");
const passwordController = require("../controllers/passwordController"); 

const router = express.Router();

router.post("/signup", passwordController.signup);
router.post("/login", passwordController.login);

module.exports = router;
