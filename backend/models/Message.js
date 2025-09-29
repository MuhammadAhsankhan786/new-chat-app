import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    from: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Kis ne bheja
    to: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // Kisko bheja
    content: { type: String, required: true }, // Message text
    group: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Group", // 🆕 Group reference
    },
  },
  { timestamps: true } // createdAt, updatedAt auto
);

const Message = mongoose.model("Message", messageSchema);
export default Message;
