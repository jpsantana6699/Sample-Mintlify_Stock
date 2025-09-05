import { Model, DataTypes, Optional } from 'sequelize';
import sequelize from '../config/database';

interface ProductAttributes {
  id: number;
  name: string;
  description: string;
  price: number;
  stock_real: number;
  stock_virtual: number;
  stock_reserved: number;
  min_stock: number;
  max_stock: number;
  is_active: boolean;
}

interface ProductCreationAttributes extends Optional<ProductAttributes, 'id'> {}

class Product extends Model<ProductAttributes, ProductCreationAttributes> 
  implements ProductAttributes {
  
  public id!: number;
  public name!: string;
  public description!: string;
  public price!: number;
  public stock_real!: number;
  public stock_virtual!: number;
  public stock_reserved!: number;
  public min_stock!: number;
  public max_stock!: number;
  public is_active!: boolean;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;

  // Método para reservar estoque
  public async reserveStock(quantity: number): Promise<boolean> {
    if (this.stock_virtual >= quantity) {
      this.stock_virtual -= quantity;
      this.stock_reserved += quantity;
      await this.save();
      return true;
    }
    return false;
  }

  // Método para liberar estoque reservado
  public async releaseReservedStock(quantity: number): Promise<void> {
    this.stock_virtual += quantity;
    this.stock_reserved = Math.max(0, this.stock_reserved - quantity);
    await this.save();
  }

  // Método para confirmar saída de estoque
  public async confirmStockOut(quantity: number): Promise<void> {
    this.stock_real = Math.max(0, this.stock_real - quantity);
    this.stock_reserved = Math.max(0, this.stock_reserved - quantity);
    await this.save();
  }

  // Método para adicionar ao estoque
  public async addStock(quantity: number): Promise<void> {
    this.stock_real += quantity;
    this.stock_virtual += quantity;
    await this.save();
  }

  // Método para atualizar estoque virtual
  public async updateVirtualStock(percentage: number = 0.5): Promise<void> {
    const availableStock = this.stock_real - this.stock_reserved;
    this.stock_virtual = Math.floor(availableStock * percentage);
    await this.save();
  }
}

Product.init({
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  price: {
    type: DataTypes.DECIMAL(10, 2),
    allowNull: false
  },
  stock_real: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  stock_virtual: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  stock_reserved: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  min_stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0
  },
  max_stock: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 1000
  },
  is_active: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true
  }
}, {
  sequelize,
  modelName: 'Product',
  tableName: 'products'
});

// Exporte como padrão
export default Product;