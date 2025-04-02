const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");

router.get("/", profileController.showProfilePage);
router.get("/:id", profileController.showProfilePage);
router.post("/:id/edit", profileController.editProfile);
router.post("/:id/plan-to-read", profileController.addToPlanToRead);
router.delete("/:id/plan-to-read/:bookId", profileController.removeFromPlanToRead);

module.exports = router;