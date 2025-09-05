import { Request, Response } from 'express';
import StockService from '../services/stockService';
import Product from '../models/Product';

class StockController {

  async createProduct(req: Request, res: Response): Promise<Response> {
    try {
      const { name, description, price, stock_real } = req.body;

      const product = await Product.create({
        name,
        description,
        price,
        stock_real,
        stock_virtual: Math.floor(stock_real * 0.5),
        stock_reserved: 0,
        min_stock: 0,
        max_stock: 1000,
        is_active: true
      });

      return res.json({
        success: true,
        message: 'Produto criado com sucesso',
        product
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      } else {
        return res.status(500).json({
          success: false,
          message: 'Erro desconhecido'
        });
      }
    }
  }

  async reserveStock(req: Request, res: Response): Promise<Response> {
    try {
      const { productId, quantity } = req.body;

      const reserved = await StockService.reserveStock(productId, quantity);

      if (reserved) {
        return res.json({
          success: true,
          message: 'Estoque reservado com sucesso'
        });
      } else {
        return res.status(400).json({
          success: false,
          message: 'Estoque insuficiente'
        });
      }
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      } else {
        return res.status(500).json({
          success: false,
          message: 'Erro desconhecido'
        });
      }
    }
  }

  async confirmStockOut(req: Request, res: Response): Promise<Response> {
    try {
      const { productId, quantity } = req.body;

      await StockService.confirmStockOut(productId, quantity);

      return res.json({
        success: true,
        message: 'Saída de estoque confirmada'
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      } else {
        return res.status(500).json({
          success: false,
          message: 'Erro desconhecido'
        });
      }
    }
  }

  async addStock(req: Request, res: Response): Promise<Response> {
    try {
      const { productId, quantity } = req.body;

      await StockService.addStock(productId, quantity);

      return res.json({
        success: true,
        message: 'Estoque adicionado com sucesso'
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      } else {
        return res.status(500).json({
          success: false,
          message: 'Erro desconhecido'
        });
      }
    }
  }

  async checkAvailability(req: Request, res: Response): Promise<Response> {
    try {
      const { productId, quantity } = req.query;

      const available = await StockService.checkStockAvailability(
        Number(productId),
        Number(quantity)
      );

      return res.json({
        available,
        productId: Number(productId),
        quantity: Number(quantity)
      });
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      } else {
        return res.status(500).json({
          success: false,
          message: 'Erro desconhecido'
        });
      }
    }
  }

  async getStockInfo(req: Request, res: Response): Promise<Response> {
    try {
      const { productId } = req.params;

      const stockInfo = await StockService.getStockInfo(Number(productId));

      return res.json(stockInfo);
    } catch (error) {
      if (error instanceof Error) {
        return res.status(500).json({
          success: false,
          message: error.message
        });
      } else {
        return res.status(500).json({
          success: false,
          message: 'Erro desconhecido'
        });
      }
    }
  }
}

export default new StockController();