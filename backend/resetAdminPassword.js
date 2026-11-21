
import mongoose from "mongoose";
import dotenv from "dotenv";
import readline from "readline/promises";
import { stdin as input, stdout as output } from "process";
import User from "./models/User.js";

dotenv.config();

const rl = readline.createInterface({ input, output });

async function resetPassword() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected!");

    const email = "admin@studentshub.com";

    const user = await User.findOne({ email });

    if (!user || user.role !== "admin") {
      console.log("Admin account not found or role is not admin.");
      return;
    }

    const newPassword = await rl.question(
      "Enter your new Admin password: "
    );

    if (newPassword.length < 8) {
      console.log("Password must contain at least 8 characters.");
      return;
    }

    user.password = newPassword;
    await user.save();

    console.log("Admin password reset successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    rl.close();
    await mongoose.disconnect();
  }
}

resetPassword();
