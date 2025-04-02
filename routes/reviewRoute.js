const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");
const profileController = require("../controllers/profileController");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

router.get("/:olid", reviewController.getReviews);

router.post("/reviews", authMiddleware, reviewController.postReview);

router.put("/reviews/:ReviewID", authMiddleware,  reviewController.editReview);

router.delete("/:id", authMiddleware, reviewController.deleteReview);

router.get("/profile/:id", profileController.showProfilePage);

module.exports = router;
