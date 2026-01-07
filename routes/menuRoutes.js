import express from 'express';
import {
  getAllCoffee,
  getCoffeeById,
  createCoffee,
  updateCoffee,
  deleteCoffee,
  uploadCoffeeImage
} from '../controllers/menuController.js';
import { verifyToken, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

// ========== PUBLIC ROUTES ==========
router.get('/', getAllCoffee);
router.get('/:id', getCoffeeById);

// ========== ADMIN ONLY ROUTES ==========
router.post('/', verifyToken, authorizeRoles('admin'), createCoffee);
router.put('/:id', verifyToken, authorizeRoles('admin'), updateCoffee);
router.delete('/:id', verifyToken, authorizeRoles('admin'), deleteCoffee);
router.post('/upload', verifyToken, authorizeRoles('admin'), uploadCoffeeImage);

export default router;