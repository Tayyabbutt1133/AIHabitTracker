import express from 'express';
import { getUserProgress, getHabitsCountProgress } from '../controllers/progress.controller.js';


const router = express.Router();


router.get('/habits-progress/:userId', getUserProgress);
router.get('/habit-counts/:userId', getHabitsCountProgress);


export default router