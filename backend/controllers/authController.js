const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const testController = (req, res) => {

    res.json({
        success: true,
        message: "Auth Controller Working Successfully"
    });

};

const registerController = async(req, res) => {

    const { name, email, password } = req.body;

    // Validation

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    if (password.length < 6) {
        return res.status(400).json({
            success: false,
            message: "Password must be at least 6 characters"
        });
    }

    // Check if user already exists

    const existingUser = await User.findOne({ email });

    if (existingUser) {
        return res.status(400).json({
            success: false,
            message: "User already exists"
        });
    }

    // Create new user
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        password: hashedPassword
    });
    res.status(200).json({
        success: true,
        message: "Register API Working",
        data: {
            name,
            email,
            password
        }
    });

};

const loginController = async(req, res) => {

    try {

        const { email, password } = req.body;

        // Check email and password

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password"
            });
        }

        // Find user

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Compare password

        const match = await bcrypt.compare(password, user.password);

        if (!match) {
            return res.status(401).json({
                success: false,
                message: "Invalid Password"
            });
        }

        const token = jwt.sign({
                id: user._id,
                email: user.email
            },
            process.env.JWT_SECRET, {
                expiresIn: "7d"
            }
        );

        // Token generation (abhi next step me secret key add karenge)

        res.status(200).json({
            success: true,
            message: "Login Successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            success: false,
            message: "Something went wrong"
        });

    }

};

module.exports = {
    testController,
    registerController,
    loginController
};