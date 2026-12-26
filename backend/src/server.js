require('dotenv').config();
const app = require('./app');
const { connectDb } = require('./config/db');
const { seedDatabase } = require('./utils/seedDatabase');

const PORT = process.env.PORT || 3000;

async function start() {
  await connectDb();
  await seedDatabase();
  app.listen(PORT, () => {
    console.log(`Lumière Beauty API running on http://localhost:${PORT}`);
  });
}

start().catch((error) => {
  console.error('Failed to start API:', error.message);
  process.exit(1);
});
