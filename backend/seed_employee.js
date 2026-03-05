const { Employee } = require('./models');
async function seed() {
  await Employee.create({
    identificationNumber: '12345',
    firstName: 'Juan',
    lastName: 'Pérez',
    birthDate: '1985-05-15',
    gender: 'M',
    jobTitle: 'Operario',
    department: 'Producción'
  });
  console.log('Employee seeded');
}
seed();
