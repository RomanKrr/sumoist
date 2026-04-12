import express from "express";
import { User } from "../models/user.model.js";
import { connectDB } from "../config/db.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    await connectDB();

    const event = req.body;

    // Clerk event structure
    const data = event.data;

    const newUser = await User.create({
      clerkId: data.id,
      email: data.email_addresses?.[0]?.email_address,
      name: `${data.first_name || ""} ${data.last_name || ""}`.trim() || "User",
      imageUrl: data.image_url,
    });

    console.log("USER CREATED IN MONGO:", newUser);

    res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;