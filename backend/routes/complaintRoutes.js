
const express = require("express");
const router = express.Router();

const {
    createComplaint,
    getComplaints,
    updateComplaint,
    updateComplaintStatus,
    deleteComplaint
} = require("../controllers/complaintController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

// Logged-in students and admins
router.post("/", protect, createComplaint);
router.get("/", protect, getComplaints);

// Students can edit/delete their own complaints.
// Admins can edit/delete any complaint.
router.put("/:id", protect, updateComplaint);
router.delete("/:id", protect, deleteComplaint);

// Admin-only status management will be added separately.
router.patch("/:id/status", protect, adminOnly, updateComplaintStatus);

module.exports = router;
