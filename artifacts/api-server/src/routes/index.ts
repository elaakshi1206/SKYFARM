import { Router, type IRouter } from "express";
import healthRouter from "./health";
import profileRouter from "./profile";
import detectionsRouter from "./detections";

const router: IRouter = Router();

router.use(healthRouter);
router.use(profileRouter);
router.use(detectionsRouter);

export default router;
