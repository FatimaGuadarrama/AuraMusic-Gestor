import express from 'express';
import {
  getProducto,
  createProducto,
  updateProducto,
  deleteProducto,
  getProductoById
} from '../controllers/productoController.js';

import protect from '../middleware/auth.js';
import upload from '../config/multer.js';

const router = express.Router();

router.use(protect);

router.get('/', getProducto);
router.post('/', upload.single('foto_producto'), createProducto);
router.put('/:id', upload.single('foto_producto'), updateProducto);
router.delete('/:id', deleteProducto)
router.get('/:id', getProductoById);

export default router;