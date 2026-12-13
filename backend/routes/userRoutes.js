const express = require("express");
const router = express.Router()

const userModel = require("../models/userModel");
const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.post("/register", (req, res) => {
    const { fullName, email, password, phone, role } = req.body;

    if (!fullName || !email || !password || !phone || !role) {
        return res.status(400).json({
            success: false,
            message: "Please provide fullName, email, password, phone, and role."
        });
    }

    const allowedRoles = ["customer", "provider"];

    if (!allowedRoles.includes(role)) {
        return res.status(400).json({
            success: false,
            message: "Invalid role selected"
        });
    }

    try {
        const user = userModel.createUser(fullName, email, password, phone, role);
        res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: user
        });
    } catch (error) {
        if (error.code === "SQLITE_CONSTRAINT_UNIQUE") {
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        res.status(500).json({
            success: false,
            message: "An error occurred while registering the user"
        });
    }
});

router.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please provide email and password."
        });
    }

    const user = userModel.findUserByEmail(email);

    if (!user) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const passwordIsValid = require("bcryptjs").compareSync(password, user.password_hash);

    if (!passwordIsValid) {
        return res.status(401).json({
            success: false,
            message: "Invalid email or password"
        });
    }

    const token = require("jsonwebtoken").sign( { id: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });

    res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        data: {
            id: user.id,
            full_name: user.full_name,
            email: user.email,
            role: user.role,
        }
    });
});

router.get("/profile", authenticateToken, (req, res) => {
    const user = userModel.findUserById(req.user.id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "User profile retrieved successfully",
        data: user
    });
}
);

router.get("/provider-dashboard", authenticateToken, authorizeRoles("provider"), (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to the provider dashboard"
    });
});



module.exports = router;