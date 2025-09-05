import express from 'express';
import sequelize from './config/database';
import stockRoutes from './routes/stockRoutes';
import Product from './models/Product';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api', stockRoutes);

app.get('/', (req, res) => {
  res.json({
    message: 'API de Estoque Funcionando!',
    routes: [
      'POST /api/product/create',
      'POST /api/stock/add',
      'GET /api/stock/info/:id',
      'GET /api/stock/check?productId=X&quantity=Y',
      'POST /api/stock/reserve',
      'POST /api/stock/confirm-out'
    ]
  });
});

async function createTestData() {
  try {
    await sequelize.sync({ force: true });

    const testProduct = await Product.create({
      name: 'Notebook Gamer',
      description: 'Notebook Gamer i7 16GB RTX 3060',
      price: 4500.00,
      stock_real: 100,
      stock_virtual: 50,
      stock_reserved: 0,
      min_stock: 10,
      max_stock: 200,
      is_active: true
    });

    console.log('✅ Produto de teste criado com ID:', testProduct.id);
    console.log('📊 Estoque real:', testProduct.stock_real);
    console.log('📊 Estoque virtual:', testProduct.stock_virtual);

  } catch (error) {
    console.error('❌ Erro ao criar dados de teste:', error);
  }
}

async function startServer() {
  try {
    await sequelize.authenticate();
    console.log('✅ Conectado ao banco SQLite em memória');

    await createTestData();

    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
      console.log(`🌐 URL: http://localhost:${PORT}`);
      console.log('\n📋 Rotas disponíveis:');
      console.log('POST   /api/product/create');
      console.log('POST   /api/stock/add');
      console.log('GET    /api/stock/info/:id');
      console.log('GET    /api/stock/check?productId=1&quantity=10');
      console.log('POST   /api/stock/reserve');
      console.log('POST   /api/stock/confirm-out');
      console.log('\n💡 Dica: Use o Postman para testar as rotas!');
    });
  } catch (error) {
    console.error('❌ Erro ao iniciar servidor:', error);
  }
}

startServer();