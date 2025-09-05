import Product from '../models/Product';

class StockService {

  // Reservar estoque para um pedido
  async reserveStock(productId: number, quantity: number): Promise<boolean> {
    const product = await Product.findByPk(productId);

    if (!product || !product.is_active) {
      throw new Error('Produto não encontrado ou inativo');
    }

    return await product.reserveStock(quantity);
  }

  async confirmStockOut(productId: number, quantity: number): Promise<void> {
    const product = await Product.findByPk(productId);

    if (!product) {
      throw new Error('Produto não encontrado');
    }

    await product.confirmStockOut(quantity);

    await product.updateVirtualStock(0.5);
  }

  async addStock(productId: number, quantity: number): Promise<void> {
    const product = await Product.findByPk(productId);

    if (!product) {
      throw new Error('Produto não encontrado');
    }

    await product.addStock(quantity);

    await product.updateVirtualStock(0.5);
  }

  async releaseReservedStock(productId: number, quantity: number): Promise<void> {
    const product = await Product.findByPk(productId);

    if (!product) {
      throw new Error('Produto não encontrado');
    }

    await product.releaseReservedStock(quantity);

    await product.updateVirtualStock(0.5);
  }

  async checkStockAvailability(productId: number, quantity: number): Promise<boolean> {
    const product = await Product.findByPk(productId);

    if (!product || !product.is_active) {
      return false;
    }

    return product.stock_virtual >= quantity;
  }

  async getStockInfo(productId: number): Promise<{
    real: number;
    virtual: number;
    reserved: number;
    available: number;
  }> {
    const product = await Product.findByPk(productId);

    if (!product) {
      throw new Error('Produto não encontrado');
    }

    return {
      real: product.stock_real,
      virtual: product.stock_virtual,
      reserved: product.stock_reserved,
      available: product.stock_virtual
    };
  }
}

export default new StockService();