const Complaint = require("../models/Complaint");

// Create complaint
exports.createComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.create({
            ...req.body,
            student: req.user.id
        });
        res.status(201).json(complaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Get complaints
exports.getComplaints = async (req, res) => {
    try {
        const filter = req.user.role === "admin"
            ? {}
            : { student: req.user.id };

        const complaints = await Complaint.find(filter).populate("student", "name email");
        res.json(complaints);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update complaint
exports.updateComplaint = async (req, res) => {
    try {
        const filter = req.user.role === "admin"
            ? { _id: req.params.id }
            : { _id: req.params.id, student: req.user.id };

        const complaint = await Complaint.findOneAndUpdate(
            filter,
            req.body,
            { new: true, runValidators: true }
        );

        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        res.json(complaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Delete complaint
exports.deleteComplaint = async (req, res) => {
    try {
        const filter = req.user.role === "admin"
            ? { _id: req.params.id }
            : { _id: req.params.id, student: req.user.id };

        const complaint = await Complaint.findOneAndDelete(filter);

        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        res.json({ message: "Complaint deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};