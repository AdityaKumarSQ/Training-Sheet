import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullname: {
    required: [true, "fullname is required"],
    type: String,
  },
  email: {
    required: [true, "email is required"],
    type: String,
    unique: true,
    lowercase: true,
    trim: true,
  },
  password: {
    required: [true, "password is required"],
    type: String,
    minlength: [6, "Password must be at least 6 characters"],
  },
});

const User = mongoose.model("User", userSchema);
export default User;
