import Group from "../models/Group.js";

// ✅ Create new group
export const createGroup = async (req, res) => {
  const { name, members } = req.body;

  if (!name || !members || members.length < 2) {
    return res.status(400).json({
      message: "Group name aur kam az kam 2 members chahiye",
    });
  }

  try {
    // 👤 Current user ko bhi group me add karna
    if (!members.includes(req.user)) {
      members.push(req.user);
    }

    const newGroup = await Group.create({ name, members });

    return res.status(201).json({
      message: "Group created successfully!",
      group: newGroup,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Failed to create group",
      error: err.message,
    });
  }
};

// ✅ Get all groups where current user is a member
export const getGroups = async (req, res) => {
  try {
    const groups = await Group.find({ members: req.user }) // 🔎 Filter groups by logged-in user
      .populate("members", "name email") // Optional: show members' basic info
      .sort({ updatedAt: -1 }); // 📆 Latest updated group first

    res.status(200).json(groups);
  } catch (err) {
    res.status(500).json({
      message: "Failed to fetch groups",
      error: err.message,
    });
  }
};
