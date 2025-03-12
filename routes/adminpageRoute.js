const express = require("express");
const adminController = require("../controllers/adminController");

const router = express.Router();

router.get("/explorepage", adminController.adminController);
router.delete("/books/:id", adminController.bookRemoveController);
router.post("/books", adminController.bookFormController);

module.exports = router;
