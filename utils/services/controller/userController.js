import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

export const createUser = async (req, res) => {
  try {
    const { name, password, gmail } = req.body;

    if (!name || !password || !gmail) {
      return res.status(400).json({ message: " Please fill in all fields: name, password, gmail" });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({ name, password: hashedPassword, gmail });
    await user.save();

    res.status(201).json({ message: "User created successfully", user });
  } catch (error) {
    res.status(500).json({ message: " Failed to create user", error: error.message });
  }
};

// ✅ make sure function name matches your router import
export const loginUser = async (req, res) => {
  try {
    const { gmail, password } = req.body;

    if (!gmail || !password) {
      return res.status(400).json({ message: " Gmail and password are required." });
    }

    const user = await User.findOne({ gmail });
    if (!user) {
      return res.status(404).json({ message: "Invalid gmail or password." });
    }

    // compare hashed password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid gmail or password." });
    }

    // generate token
    const token = jwt.sign(
      { id: user._id, name: user.name, gmail: user.gmail },
      process.env.JWT_SECRET || "mysecretkey",
      { expiresIn: "1h" }
    );

    res.status(200).json({
      message: "✅ Login successful",
      user: { id: user._id, name: user.name, gmail: user.gmail },
      token,
    });
  } catch (error) {
    res.status(500).json({ message: " Login failed", error: error.message });
  }
};

// ---------------------------
// Update User
// ---------------------------
export const updateUser = async (req, res) => {
  try {
    const { name, gmail, password } = req.body;

    if (!name && !gmail && !password) {
      return res.status(400).json({ message: " At least one field is required." });
    }

    const updateData = {};
    if (name) updateData.name = name;
    if (gmail) updateData.gmail = gmail;
    if (password) updateData.password = await bcrypt.hash(password, 10);

    const updatedUser = await User.findByIdAndUpdate(req.params.id, updateData, { new: true });

    if (!updatedUser) {
      return res.status(404).json({ message: " User not found" });
    }

    res.status(200).json({
      message: "✅ User updated successfully",
      updatedUser: { id: updatedUser._id, name: updatedUser.name, gmail: updatedUser.gmail },
    });
  } catch (error) {
    res.status(500).json({ message: " Update failed", error: error.message });
  }
};
