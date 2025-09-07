const User = require("../models/User");

exports.getUser = async (req, res) => {
  try {
    const user = await User.find();
    res.json({ user: user, message: "The User fetched Successfully" });
  } catch (error) {
    res.json({ error: error });
  }
};

exports.postUser = async (req, res) => {
  try {
    const { name, email, phoneno, age } = req.body;

    const user = User.create({
      name: name,
      email: email,
      phoneno: phoneno,
      age: age,
    });

    res.json({ message: "user created successfully"});
  } catch (err) {
    res.json({ error: err });
  }
};

// UPDATE user
exports.updateUser = async (req, res) => {
  try {
    const { id } = req.params; // get user id from URL
    const { name, email, phoneno, age } = req.body;

    const updatedUser = await User.findByIdAndUpdate(id, {
      name,
      email,
      phoneno,
      age,
    });

    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User updated successfully", data: updatedUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedUser = await User.findByIdAndDelete(id);

    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ message: "User deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
};

