import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  email: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

const preferenceSchema = new mongoose.Schema({
  userName: {type: String, required: true},
  theme: {type: String, required: true},
});

const User = mongoose.model("User", userSchema);
const Preference = mongoose.model("Preference", preferenceSchema);

export default User;
export {Preference};