const requireSignIn = require("../middleware/authMiddleware");

const express = require("express");

const router = express.Router();

const {
    testController,
    registerController,
    loginController
} = require("../controllers/authController");

router.get("/test", testController);

router.post("/register", registerController);

router.post("/login", loginController);

module.exports = router;

router.get("/dashboard", requireSignIn, (req, res) => {

    res.status(200).json({
        success: true,
        message: "Welcome to Dashboard",
        user: req.user
    });

});