import { Router } from "express";
import { awardPoints, getUserStats } from "../gamification/service";


const router = Router();


router.post("/award", async (req, res) => {
const { userId, action } = req.body;
const result = await awardPoints(userId, action);
res.json(result);
});


router.get("/stats/:userId", async (req, res) => {
const { userId } = req.params;
const stats = await getUserStats(Number(userId));
res.json(stats);
});


export default router;