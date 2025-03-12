const express = require("express");
const profileController = require("../controllers/profileController");
const router = express.Router();

router.get("/:id", profileController.showProfilePage);
router.post("/:id/edit", profileController.updateProfile); 

module.exports = router;
