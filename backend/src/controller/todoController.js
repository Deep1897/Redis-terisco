const Model = require("../model/todoModel");
const redisClient = require("../util/redisClient");

// CREATE
exports.createUser = async (req, res) => {
  const { name, role, address } = req.body;

  try {
    if (!name || !role || !address) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const user = await Model.create({ name, role, address });

    // ❗ Invalidate cache
    await redisClient.del("users");

    return res.status(200).json({
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET ALL (with caching)
exports.getAllUser = async (req, res) => {
  try {
    // 1. check cache
    const cached = await redisClient.get("users");

    if (cached) {
      console.log("⚡ From Redis");
      return res.status(200).json({
        message: "All users (cache)",
        data: JSON.parse(cached),
      });
    }

    // 2. fetch from DB
    const users = await Model.find({});

    // 3. store in Redis (TTL 60 sec)
    await redisClient.setEx("users", 60, JSON.stringify(users));

    console.log("📦 From DB");

    return res.status(200).json({
      message: "All users",
      data: users,
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// UPDATE
exports.userUpdate = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await Model.findByIdAndUpdate(
      { _id: id },
      req.body,
      { new: true }
    );

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // ❗ Invalidate cache
    await redisClient.del("users");

    return res.status(200).json({
      message: "User updated successfully!",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE
exports.deleteUser = async (req, res) => {
  const { id } = req.params;

  try {
    const user = await Model.findByIdAndDelete({ _id: id });

    if (!user) {
      return res.status(400).json({ message: "User not exist" });
    }

    // ❗ Invalidate cache
    await redisClient.del("users");

    return res.status(200).json({
      message: "User deleted",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};