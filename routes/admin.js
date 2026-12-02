const express = require("express");
const router = express.Router();

const User = require("../models/User");
const { auth, adminOnly } = require("../middleware/auth");

// Only authenticated admins can access this route
router.get("/users", auth, adminOnly, async (req, res) => {
    try {
        const users = await User.find().select("-password");

        res.json({
            message: "Admin Access Granted",
            users
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;