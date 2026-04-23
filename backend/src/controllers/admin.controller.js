
const User = require("../models/User.model");




// Get all users
exports.getAllUsers = async (req, res) => {
  try {
    const users = await User.find()
      .select("-password") // Exclude password
      .sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Flag user manually
exports.flagUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(403).json({ message: "Cannot flag an admin" });
    }

    user.complaintFlag += 1;
    await user.save();

    res
      .status(200)
      .json({
        message: "User flagged successfully",
      });
  } catch (error) {
    console.error("Error flagging user:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// Ban user
exports.banUser = async (req, res) => {
  try {
    const { id } = req.params;

    // Prevent self-ban
    if (id === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot ban yourself" });
    }

    const user = await User.findById(id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    if (user.role === "admin") {
      return res.status(403).json({ message: "Cannot ban another admin" });
    }

    user.isBanned = true;
    await user.save();

    res.status(200).json({ message: "User banned successfully" });
  } catch (error) {
    console.error("Error banning user:", error);
    res.status(500).json({ message: "Server error" });
  }
};


