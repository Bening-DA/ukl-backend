import express from 'express';
import {
  getAllKasir,
  createKasir,
  updateKasir,
  deleteKasir
} from '../controllers/kasirController.js';
import { verifyToken, authorizeRoles } from '../middleware/authMiddleware.js';

const router = express.Router();

// Hanya admin yang bisa mengakses semua endpoint kasir
router.use(verifyToken, authorizeRoles('admin'));

router.get('/', getAllKasir);
router.post('/', createKasir);
router.put('/:id', updateKasir);
router.delete('/:id', deleteKasir);

export default router;