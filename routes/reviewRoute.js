const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController");


router.get("/:id", reviewController.getReviews);  

router.post("/", reviewController.postReview); 

router.delete("/:id", reviewController.deleteReview);  

module.exports = router;
