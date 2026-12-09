const express = require("express");
const router = express.Router();

const {
    createComplaint,
    getComplaints,
    updateComplaint,
    deleteComplaint
} = require("../controllers/complaintController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.post("/", protect, createComplaint);
router.get("/", protect, getComplaints);
router.put("/:id", protect, updateComplaint);
router.delete("/:id", protect, deleteComplaint);

module.exports = router;