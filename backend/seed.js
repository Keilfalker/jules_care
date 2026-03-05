const { User, sequelize } = require('./models');
const bcrypt = require('bcryptjs');
async function seed() {
  await sequelize.sync({ force: true });
  const h = await bcrypt.hash('admin123', 10);
  await User.findOrCreate({ where: { email: 'doctor@enterprise.com' }, defaults: { name: 'Dr. Sanchez', email: 'doctor@enterprise.com', password: h, role: 'doctor' } });
  console.log('Seed done');
}
seed();
