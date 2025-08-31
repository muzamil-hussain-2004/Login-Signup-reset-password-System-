import express from 'express';
import {
    signup,
    login,
    requestReset,
    resetPassword,
    profile
} from '../controllers/authController.js';

const router = express.Router();

router.post('/signup', signup);
router.post('/login',login);
router.post('/request-reset', requestReset);
router.post('/reset-password', resetPassword);
router.post("/profile",profile);

export default router;