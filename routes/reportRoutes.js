import express from 'express';
import { getSalesReport } from '../controllers/reportController.js';
import { verifyToken, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET SALES REPORT (Admin only)
router.get('/sales', verifyToken, authorizeRoles('admin'), getSalesReport);

export default router;