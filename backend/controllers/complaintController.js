const Complaint = require("../models/Complaint");

// Create complaint
exports.createComplaint = async (req, res) => {
    try {
        const complaint = await Complaint.create({
    title: req.body.title,
    category: req.body.category,
    roomNumber: req.body.roomNumber,
    description: req.body.description,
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

// Update complaint details
exports.updateComplaint = async (req, res) => {
    try {
        const { title, category, roomNumber, description } = req.body;

        const updates = {};
        if (title !== undefined) updates.title = title;
        if (category !== undefined) updates.category = category;
        if (roomNumber !== undefined) updates.roomNumber = roomNumber;
        if (description !== undefined) updates.description = description;

        const filter = req.user.role === "admin"
            ? { _id: req.params.id }
            : { _id: req.params.id, student: req.user.id };

        const complaint = await Complaint.findOneAndUpdate(
            filter,
            updates,
            { new: true, runValidators: true }
        ).populate("student", "name email");

        if (!complaint) {
            return res.status(404).json({ message: "Complaint not found" });
        }

        res.json(complaint);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Admin-only status update
exports.updateComplaintStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const allowedStatuses = ["Pending", "In Progress", "Resolved"];

        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ message: "Invalid complaint status" });
        }

        const complaint = await Complaint.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true, runValidators: true }
        ).populate("student", "name email");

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