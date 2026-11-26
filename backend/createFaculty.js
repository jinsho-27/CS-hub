import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

async function createFaculty() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "faculty@studentshub.com";
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("Faculty account already exists.");
      return;
    }

    const hashedPassword = await bcrypt.hash("Faculty@123", 12);

    await User.create({
      name: "Faculty Member",
      email,
      password: hashedPassword,
      role: "faculty",
    });

    console.log("Faculty account created successfully!");
  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createFaculty();