const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");

router.get("/:olid", reviewController.getReviews);

router.post("/",  reviewController.postReview);

module.exports = router;