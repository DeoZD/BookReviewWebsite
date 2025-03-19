const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const profileController = require("../controllers/profileController");

router.get("/:olid", reviewController.getReviews);

router.post("/:olid",  reviewController.postReview);

router.delete("/:id", reviewController.deleteReview);  

router.get("/profile/:id", profileController.showProfilePage);

module.exports = router;