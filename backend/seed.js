require('dotenv').config();
const mongoose = require('mongoose');
const MenuItem = require('./models/MenuItem');
const Testimonial = require('./models/Testimonial');
const User = require('./models/User');

const menuItems = [
  { name: 'Espresso', description: 'Rich and bold espresso shot with a hint of vanilla', price: 3, category: 'coffee' },
  { name: 'Americano', description: 'Rich espresso with hot water for a smooth finish', price: 15, category: 'coffee' },
  { name: 'Latte', description: 'Smooth and creamy latte with a hint of vanilla', price: 7, category: 'coffee' },
  { name: 'Cappuccino', description: 'Rich and bold espresso shot topped with velvety foam', price: 7, category: 'coffee' },
  { name: 'Macchiato', description: 'Rich espresso with hot water for a smooth finish', price: 9, category: 'coffee' },
  { name: 'Cortado', description: 'Rich espresso cut with a small amount of warm milk', price: 12, category: 'coffee' },
];

const testimonials = [
  { name: 'Husssein Shihab', role: 'Regular', message: 'Caffeine Cove never disappoints! The coffee is always fresh, rich, and perfectly brewed and the ambiance is cozy, making it my go-to spot for work and relaxation.' },
  { name: 'Jihad Melham', role: 'Regular', message: 'I love Caffeine Cove! The coffee is rich and aromatic, and the cozy atmosphere combined with excellent service makes it the perfect spot to relax or get work done.' },
  { name: 'Mohammad Abdulghani', role: 'Regular', message: 'Caffeine Cove is always amazing! Their coffee is perfectly brewed, fresh, and full of flavor, and the friendly service makes every visit enjoyable.' },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected. Seeding...');

  await MenuItem.deleteMany({});
  await MenuItem.insertMany(menuItems);

  await Testimonial.deleteMany({});
  await Testimonial.insertMany(testimonials);

  const adminEmail = 'admin@caffeinecove.com';
  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    await User.create({
      fullName: 'Caffeine Cove Admin',
      email: adminEmail,
      password: 'admin123',
      role: 'admin',
    });
    console.log(`Admin created: ${adminEmail} / admin123`);
  }

  console.log('Seed complete.');
  process.exit(0);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
