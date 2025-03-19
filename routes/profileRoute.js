const express = require("express");
const router = express.Router();
const profileController = require("../controllers/profileController");

router.get("/", (req, res) => {
    return res.status(400).send("User ID is required.");
});
router.get("/:id", profileController.showProfilePage);
router.post("/:id/edit", profileController.editProfile);

module.exports = router;