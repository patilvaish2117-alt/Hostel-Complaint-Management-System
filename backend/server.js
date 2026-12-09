
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
let dbConnection;

const connectDB = async () => {
    if (mongoose.connection.readyState === 1) {
        return;
    }

    if (!dbConnection) {
        dbConnection = mongoose.connect(process.env.MONGO_URI)
            .then(() => {
                console.log("MongoDB Connected Successfully!");
            })
            .catch((error) => {
                dbConnection = null;
                throw error;
            });
    }

    await dbConnection;
};

// Connect before handling requests
app.use(async (req, res, next) => {
    try {
        await connectDB();
        next();
    } catch (error) {
        console.error("MongoDB Error:", error.message);
        res.status(500).json({
            message: "Database connection failed"
        });
    }
});

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/complaints", require("./routes/complaintRoutes"));

app.get("/", (req, res) => {
    res.json({
        message: "Hostel Complaint Management System API is running!"
    });
});

// Local server
if (require.main === module) {
    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
