import express from "express";
import { postHabit, getHabitsbyUserId, getAISuggestions, getHabitDetailById, deleteHabitById, updateHabit } from '../controllers/habit.controller.js'


const router = express.Router();


router.post('/post-habit', postHabit);
router.get('/user-habit/:userId', getHabitsbyUserId);
router.get('/habit-detail/:habitId', getHabitDetailById)
router.delete('/delete-habit/:habitId', deleteHabitById)
router.put('/update-habit/:habitId', updateHabit)
router.get('/all-aisuggestions/:userId', getAISuggestions)

export default router