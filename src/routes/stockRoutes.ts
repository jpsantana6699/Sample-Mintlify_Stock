import { Router } from 'express';
import StockController from '../controller/stockController';

const router = Router();

router.post('/stock/reserve', StockController.reserveStock);
router.post('/stock/confirm-out', StockController.confirmStockOut);
router.post('/stock/add', StockController.addStock);
router.get('/stock/check', StockController.checkAvailability);
router.get('/stock/info/:productId', StockController.getStockInfo);

export default router;