import express from "express";
import { getReward } from "../controllers/reward.controller.js";

const router = express.Router();


router.get('/get-reward/:userId', getReward);


export default router