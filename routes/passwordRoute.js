const express = require("express");
const passwordController = require("../controllers/passwordController"); 

const router = express.Router();

router.post("/signup", passwordController.signup);
router.post("/postlogin", passwordController.postlogin);
router.get("/login", passwordController.login);
router.get("/logout", passwordController.logout);
module.exports = router;
