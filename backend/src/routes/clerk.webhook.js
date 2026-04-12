import express from "express";
import { User } from "../models/user.model.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    console.log("🔥 WEBHOOK HIT");

    const data = req.body?.data;

    console.log("DATA:", data);

    const user = await User.create({
      clerkId: data?.id || "no-id",
      email: data?.email_addresses?.[0]?.email_address || "no-email",
      name: `${data?.first_name || ""} ${data?.last_name || ""}`.trim() || "User",
      imageUrl: data?.image_url || ""
    });

    console.log("✅ SAVED USER:", user);

    res.status(200).json({ ok: true });
  } catch (err) {
    console.log("❌ ERROR:", err);
    res.status(200).json({ ok: true });
  }
});

export default router;