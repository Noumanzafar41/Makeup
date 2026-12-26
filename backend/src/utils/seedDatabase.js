const Product = require('../models/Product');
const Admin = require('../models/Admin');
const products = require('../data/products');

async function seedDatabase({ force = false } = {}) {
  const adminEmail = (process.env.ADMIN_EMAIL || 'admin@lumierebeauty.com').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'LumiereAdmin123!';

  const existingAdmin = await Admin.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await Admin.create({
      name: 'Lumière Admin',
      email: adminEmail,
      password: adminPassword
    });
    console.log(`Created admin account for ${adminEmail}`);
  }

  const productCount = await Product.countDocuments();
  if (force || productCount === 0) {
    if (productCount > 0) {
      await Product.deleteMany({});
    }
    await Product.insertMany(products);
    console.log(`Seeded ${products.length} beauty products`);
    return;
  }

  const stale = await Product.findOne({
    $or: [
      { sortOrder: { $exists: false } },
      { image: /photo-1620916564558|photo-1570194065650/ }
    ]
  });

  if (stale) {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log(`Refreshed ${products.length} beauty products`);
  }
}

module.exports = { seedDatabase };
