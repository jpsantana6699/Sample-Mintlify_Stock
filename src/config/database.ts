import { Sequelize } from 'sequelize';

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: ':memory:',
  logging: console.log,
});

sequelize.authenticate()
  .then(() => console.log('✅ Conectado ao SQLite em memória'))
  .catch(err => console.error('❌ Erro SQLite:', err));

export default sequelize;