import mongoose from "mongoose";
import bcrypt from "bcryptjs";

// 1️⃣ User schema define kar rahe hain
const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true, // extra space hata dega
    },
    lastName: {
      type: String,
      required: true,
      trim: true, // extra space hata dega
    },
    email: {
      type: String,
      required: true,
      unique: true, // duplicate email allow nahi karega
      lowercase: true, // email lowercase me store hoga
    },
    password: {
      type: String,
      required: true,
      minlength: 6, // kam az kam 6 characters
    },
  },
  { timestamps: true } // create/update time auto add karega
);

// 2️⃣ Password save hone se pehle encrypt (hash) hoga
userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next(); // agar change nahi hua to skip
  this.password = await bcrypt.hash(this.password, 10); // 10 rounds ka hash
  next();
});

// 3️⃣ Login ke waqt comparePassword method use hoga
userSchema.methods.comparePassword = function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password); // true/false
};

// 4️⃣ Final model export
const User = mongoose.model("User", userSchema);
export default User;
