import { Router } from "express";
import { db } from "../lib/firebase";

const router = Router();

// Get detections for a user
router.get("/detections", async (req, res) => {
  const phone = req.query.phone as string;
  if (!phone) {
    return res.status(400).json({ error: "Phone number is required" });
  }

  try {
    const snapshot = await db.collection("detections")
      .where("phone", "==", phone)
      .orderBy("createdAt", "desc")
      .get();
      
    const detections = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));

    return res.json(detections);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

// Log a detection
router.post("/detections", async (req, res) => {
  const { phone, pestType, confidence, infestationLevel, imageUrl, recommendedAction } = req.body;

  if (!phone || !pestType) {
    return res.status(400).json({ error: "Phone and pest type are required" });
  }

  try {
    const newDetection = {
      phone,
      pestType,
      confidence,
      infestationLevel,
      imageUrl,
      recommendedAction,
      status: "detected",
      createdAt: new Date().toISOString()
    };

    const docRef = await db.collection("detections").add(newDetection);

    return res.json({
      id: docRef.id,
      ...newDetection,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
