const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const { connectDb } = require('./config/db');
const { seedDatabase } = require('./utils/seedDatabase');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const contactRoutes = require('./routes/contactRoutes');
const categories = require('./data/categories');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();
let seeded = false;

app.set('trust proxy', 1);
app.use(helmet());
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',') : true,
    credentials: true
  })
);
app.use(express.json({ limit: '1mb' }));
app.use(morgan(process.env.NODE_ENV === 'production' ? 'tiny' : 'dev'));

app.use(async (req, res, next) => {
  try {
    await connectDb();
    if (!seeded) {
      await seedDatabase();
      seeded = true;
    }
    next();
  } catch (error) {
    next(error);
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'lumiere-beauty-api' });
});

app.get('/api/categories', (req, res) => {
  res.json({ categories });
});

app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api', contactRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
