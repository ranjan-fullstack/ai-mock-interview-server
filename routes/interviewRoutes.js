const express = require("express");
const router = express.Router();
const { createInterview ,getMyInterviews,generateQuestion} = require("../controllers/interviewController");
const { protect } = require("../middleware/authMiddleware");

router.post("/create", protect, createInterview);
router.get("/my", protect, getMyInterviews);
router.post("/generate-question", protect, generateQuestion);

module.exports = router;