const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");

router.get("/:olid", reviewController.getReviews);

router.post("/:olid",  reviewController.postReview);

router.delete("/:id", reviewController.deleteReview);


module.exports = router;