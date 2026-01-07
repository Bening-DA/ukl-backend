import express from 'express';
import {
  createOrder,
  getAllOrders,
  getOrderById
} from '../controllers/transactionController.js';
import { verifyToken, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

// Customer bisa membuat order tanpa login
router.post('/', createOrder);

// Admin dan kasir bisa melihat orders (perlu login)
router.get('/', verifyToken, authorizeRoles('admin', 'kasir'), getAllOrders);
router.get('/:id', verifyToken, authorizeRoles('admin', 'kasir'), getOrderById);

export default router;