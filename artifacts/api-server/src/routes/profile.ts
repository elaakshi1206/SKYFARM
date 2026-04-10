import { Router } from "express";
import { db } from "../lib/firebase";

const router = Router();

// Get profile
router.get("/profile", async (req, res) => {
  const phone = req.query.phone as string;
  if (!phone) {
    return res.status(400).json({ error: "Phone number is required" });
  }

  try {
    const userDocRef = db.collection("users").doc(phone);
    const userDoc = await userDocRef.get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: "Profile not found" });
    }

    return res.json(userDoc.data());
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Save profile
router.post("/profile", async (req, res) => {
  const { phone, fullName, location, farmSize, cropType, soilType, irrigationType } = req.body;

  if (!phone) {
    return res.status(400).json({ error: "Phone number is required" });
  }

  try {
    const data = {
      phone,
      fullName,
      location,
      farmSize,
      cropType,
      soilType,
      irrigationType,
      updatedAt: new Date().toISOString()
    };
    
    // Upsert user and farm data into a single document in Firestore
    const userDocRef = db.collection("users").doc(phone);
    await userDocRef.set(data, { merge: true });

    return res.json({ success: true, ...data });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
