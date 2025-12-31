import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../models/User.js";

dotenv.config();

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);

  const hashedPassword = await bcrypt.hash("shristi123", 10);

  await User.create({
    email: "shristi@gmail.com",
    password: hashedPassword,
  });

  console.log("Admin created");
  process.exit();
}

main().catch(console.error);
