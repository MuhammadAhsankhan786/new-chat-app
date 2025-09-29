// 📦 Mongoose import
import mongoose from "mongoose";

// 🧠 Group ka structure define
const groupSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // ✅ Group ka naam lazmi hai
    },
    members: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User", // 🔗 User collection se link
      },
    ],
  },
  { timestamps: true } // ⏰ createdAt, updatedAt auto
);

// 📤 Export model
export default mongoose.model("Group", groupSchema);
