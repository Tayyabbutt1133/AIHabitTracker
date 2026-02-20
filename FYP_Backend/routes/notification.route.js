import express from "express";
import { notifyonNewHabit, notifyonStatusChanged, getAllNotifications } from '../controllers/notification.controller.js'


const router = express.Router();



router.post('/notify-newhabit', notifyonNewHabit);
router.post('/notify-habitstatus', notifyonStatusChanged);
router.get('/get-notifications/:userId', getAllNotifications);


export default router