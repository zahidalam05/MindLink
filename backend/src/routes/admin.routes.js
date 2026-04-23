const express = require("express");
const router = express.Router();
const adminController = require("../controllers/admin.controller");
const auth = require("../middleware/auth.middleware");
const admin = require("../middleware/admin.middleware");

// Apply auth and admin middleware to all routes
router.use(auth, admin);



// User Routes
router.get("/users", adminController.getAllUsers);
router.patch("/users/:id/flag", adminController.flagUser);
router.patch("/users/:id/ban", adminController.banUser);



module.exports = router;
