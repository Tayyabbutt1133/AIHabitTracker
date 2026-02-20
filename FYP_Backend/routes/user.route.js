import express from "express";
import { signup, login, changePassword, verifyEmail } from '../controllers/user.controller.js'

const router = express.Router();


router.post('/signup', signup);
router.post('/login', login);
router.put('/change-password', changePassword);
router.post('/verify-email', verifyEmail)

export default router

