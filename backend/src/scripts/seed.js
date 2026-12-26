require('dotenv').config();
const { connectDb } = require('../config/db');
const { seedDatabase } = require('../utils/seedDatabase');

async function run() {
  await connectDb();
  await seedDatabase({ force: true });
  console.log('Database seed complete.');
  process.exit(0);
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
