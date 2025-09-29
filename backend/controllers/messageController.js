import Message from "../models/Message.js";

// ✅ Send Message (to user OR group)
export const sendMessage = async (req, res) => {
  const { to, group, message } = req.body;

  // 👮 Validation: At least one recipient + message required
  if (!message || (!to && !group)) {
    return res
      .status(400)
      .json({ message: "Message and recipient are required!" });
  }

  try {
    const newMsg = new Message({
      from: req.user, // 🔐 Logged-in user from JWT
      to: to || null, // 👤 1-to-1 chat (nullable)
      group: group || null, // 👥 Group chat (nullable)
      content: message, // 💬 Actual text
    });

    await newMsg.save();

    res.status(201).json({
      message: "Message saved successfully!",
      data: newMsg,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to send message",
      error: error.message,
    });
  }
};

// ✅ Controller: Get all messages between two users
export const getMessages = async (req, res) => {
  const loggedInUser = req.user; // 🧑 JWT token se mila
  const otherUser = req.params.userId; // 👤 URL se mila

  try {
    const messages = await Message.find({
      $or: [
        { from: loggedInUser, to: otherUser },
        { from: otherUser, to: loggedInUser },
      ],
    }).sort({ createdAt: 1 }); // 📜 Ascending order (oldest → newest)

    res.status(200).json(messages);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch messages", error: err });
  }
};
