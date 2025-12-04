import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/famy-tech';

// Models
const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['user', 'admin'], default: 'user' },
  balance: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const CategorySchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String },
  image: { type: String },
  parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
  order: { type: Number, default: 0 },
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
  images: [{ type: String }],
  stock: { type: Number, default: 0 },
  stockData: [{ type: String }],
  deliveryType: { type: String, enum: ['instant', 'manual'], default: 'manual' },
  minQuantity: { type: Number, default: 1 },
  maxQuantity: { type: Number, default: 100 },
  isActive: { type: Boolean, default: true },
  featured: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

const SiteSettingsSchema = new mongoose.Schema({
  siteName: { type: String, default: 'FAMY.TECH' },
  siteDescription: { type: String, default: 'Premium Digital Marketplace' },
  siteLogo: { type: String },
  primaryColor: { type: String, default: '#00f0ff' },
  secondaryColor: { type: String, default: '#ffe600' },
  accentColor: { type: String, default: '#00f0ff' },
  currency: { type: String, default: 'USD' },
  minDeposit: { type: Number, default: 1 },
  maxDeposit: { type: Number, default: 1000 },
  paymentMethods: [{ type: String }],
  supportEmail: { type: String },
  discordLink: { type: String },
  telegramLink: { type: String },
  announcementText: { type: String },
  announcementEnabled: { type: Boolean, default: false },
  maintenanceMode: { type: Boolean, default: false },
});

const User = mongoose.models.User || mongoose.model('User', UserSchema);
const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);
const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);
const SiteSettings = mongoose.models.SiteSettings || mongoose.model('SiteSettings', SiteSettingsSchema);

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Category.deleteMany({});
    await Product.deleteMany({});
    await SiteSettings.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    const admin = await User.create({
      email: 'admin@famy.tech',
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
      balance: 1000,
    });
    console.log('Created admin user: admin@famy.tech / admin123');

    // Create test user
    const testPassword = await bcrypt.hash('test123', 12);
    await User.create({
      email: 'test@famy.tech',
      username: 'testuser',
      password: testPassword,
      role: 'user',
      balance: 50,
    });
    console.log('Created test user: test@famy.tech / test123');

    // Create parent categories
    const gamesCategory = await Category.create({
      name: 'Games',
      slug: 'games',
      description: 'Gaming products and services',
      order: 1,
    });

    const mlbbCategory = await Category.create({
      name: 'MLBB',
      slug: 'mlbb',
      description: 'Mobile Legends: Bang Bang services',
      order: 2,
    });

    const minecraftCategory = await Category.create({
      name: 'Minecraft',
      slug: 'minecraft',
      description: 'Minecraft products and accounts',
      order: 3,
    });

    const smmCategory = await Category.create({
      name: 'SMM Services',
      slug: 'smm',
      description: 'Social Media Marketing services',
      order: 4,
    });

    console.log('Created parent categories');

    // Create Games subcategories
    const robloxCategory = await Category.create({
      name: 'Roblox',
      slug: 'roblox',
      description: 'Roblox products and services',
      parent: gamesCategory._id,
      order: 1,
    });

    // Create Roblox subcategories
    const robuxCategory = await Category.create({
      name: 'Robux',
      slug: 'robux',
      description: 'Buy Robux currency',
      parent: robloxCategory._id,
      order: 1,
    });

    const robloxAccountsCategory = await Category.create({
      name: 'Accounts',
      slug: 'roblox-accounts',
      description: 'Premium Roblox accounts',
      parent: robloxCategory._id,
      order: 2,
    });

    const bloxFruitsCategory = await Category.create({
      name: 'Blox Fruits',
      slug: 'blox-fruits',
      description: 'Blox Fruits items and services',
      parent: robloxCategory._id,
      order: 3,
    });

    const adoptMeCategory = await Category.create({
      name: 'Adopt Me',
      slug: 'adopt-me',
      description: 'Adopt Me pets and items',
      parent: robloxCategory._id,
      order: 4,
    });

    // Create MLBB subcategories
    const boostingCategory = await Category.create({
      name: 'Boosting',
      slug: 'mlbb-boosting',
      description: 'Rank boosting services',
      parent: mlbbCategory._id,
      order: 1,
    });

    const diamondsCategory = await Category.create({
      name: 'Diamonds',
      slug: 'mlbb-diamonds',
      description: 'MLBB Diamonds top-up',
      parent: mlbbCategory._id,
      order: 2,
    });

    // SMM subcategories
    const instagramCategory = await Category.create({
      name: 'Instagram',
      slug: 'smm-instagram',
      description: 'Instagram growth services',
      parent: smmCategory._id,
      order: 1,
    });

    const tiktokCategory = await Category.create({
      name: 'TikTok',
      slug: 'smm-tiktok',
      description: 'TikTok growth services',
      parent: smmCategory._id,
      order: 2,
    });

    console.log('Created subcategories');

    // Create Products
    const products = [
      // Robux
      {
        name: '100 Robux',
        slug: '100-robux',
        description: 'Get 100 Robux delivered instantly to your account. Safe and secure delivery method.',
        price: 1.50,
        category: robuxCategory._id,
        stock: 100,
        deliveryType: 'instant',
        minQuantity: 1,
        maxQuantity: 10,
        featured: true,
      },
      {
        name: '500 Robux',
        slug: '500-robux',
        description: 'Get 500 Robux delivered instantly to your account. Best value pack!',
        price: 6.99,
        category: robuxCategory._id,
        stock: 50,
        deliveryType: 'instant',
        minQuantity: 1,
        maxQuantity: 5,
        featured: true,
      },
      {
        name: '1000 Robux',
        slug: '1000-robux',
        description: 'Get 1000 Robux delivered instantly to your account. Premium pack.',
        price: 12.99,
        category: robuxCategory._id,
        stock: 30,
        deliveryType: 'instant',
        minQuantity: 1,
        maxQuantity: 3,
      },
      // Blox Fruits
      {
        name: 'Buddha Fruit',
        slug: 'buddha-fruit',
        description: 'Legendary Buddha fruit for Blox Fruits. Instant delivery via gamepass.',
        price: 5.99,
        category: bloxFruitsCategory._id,
        stock: 20,
        deliveryType: 'manual',
        featured: true,
      },
      {
        name: 'Leopard Fruit',
        slug: 'leopard-fruit',
        description: 'Mythical Leopard fruit for Blox Fruits. The rarest fruit in the game!',
        price: 15.99,
        category: bloxFruitsCategory._id,
        stock: 10,
        deliveryType: 'manual',
      },
      {
        name: 'Dragon Fruit',
        slug: 'dragon-fruit',
        description: 'Mythical Dragon fruit for Blox Fruits. Powerful and rare!',
        price: 12.99,
        category: bloxFruitsCategory._id,
        stock: 15,
        deliveryType: 'manual',
      },
      // Adopt Me
      {
        name: 'Neon Unicorn',
        slug: 'neon-unicorn',
        description: 'Neon Unicorn pet for Adopt Me. Trade-ready!',
        price: 8.99,
        category: adoptMeCategory._id,
        stock: 5,
        deliveryType: 'manual',
        featured: true,
      },
      {
        name: 'Frost Dragon',
        slug: 'frost-dragon',
        description: 'Legendary Frost Dragon pet for Adopt Me. Ultra rare!',
        price: 25.99,
        category: adoptMeCategory._id,
        stock: 3,
        deliveryType: 'manual',
      },
      // Roblox Accounts
      {
        name: 'Premium Account - 5K Robux',
        slug: 'premium-account-5k',
        description: 'Premium Roblox account with 5000 Robux balance. Verified email included.',
        price: 45.99,
        category: robloxAccountsCategory._id,
        stock: 5,
        deliveryType: 'instant',
      },
      // MLBB Boosting
      {
        name: 'Grandmaster Boost',
        slug: 'grandmaster-boost',
        description: 'Boost from any rank to Grandmaster. Fast and safe boosting service.',
        price: 15.99,
        category: boostingCategory._id,
        stock: 999,
        deliveryType: 'manual',
        minQuantity: 1,
        maxQuantity: 1,
      },
      {
        name: 'Mythic Boost',
        slug: 'mythic-boost',
        description: 'Boost from any rank to Mythic. Professional boosters, 100% safe.',
        price: 29.99,
        category: boostingCategory._id,
        stock: 999,
        deliveryType: 'manual',
        minQuantity: 1,
        maxQuantity: 1,
        featured: true,
      },
      // MLBB Diamonds
      {
        name: '100 Diamonds',
        slug: 'mlbb-100-diamonds',
        description: 'Top-up 100 MLBB Diamonds to your account. Instant delivery!',
        price: 1.99,
        category: diamondsCategory._id,
        stock: 999,
        deliveryType: 'instant',
      },
      {
        name: '500 Diamonds',
        slug: 'mlbb-500-diamonds',
        description: 'Top-up 500 MLBB Diamonds to your account. Best value!',
        price: 8.99,
        category: diamondsCategory._id,
        stock: 999,
        deliveryType: 'instant',
        featured: true,
      },
      // Minecraft
      {
        name: 'Minecraft Java Edition',
        slug: 'minecraft-java',
        description: 'Full access Minecraft Java Edition account. Works worldwide.',
        price: 19.99,
        category: minecraftCategory._id,
        stock: 10,
        deliveryType: 'instant',
        featured: true,
      },
      {
        name: 'Minecraft Bedrock Edition',
        slug: 'minecraft-bedrock',
        description: 'Full access Minecraft Bedrock Edition account for Windows 10/11.',
        price: 17.99,
        category: minecraftCategory._id,
        stock: 8,
        deliveryType: 'instant',
      },
      // SMM - Instagram
      {
        name: 'Instagram Followers',
        slug: 'instagram-followers',
        description: 'High-quality Instagram followers. No password required. Gradual delivery.',
        price: 2.50,
        category: instagramCategory._id,
        stock: 999999,
        deliveryType: 'manual',
        minQuantity: 100,
        maxQuantity: 100000,
      },
      {
        name: 'Instagram Likes',
        slug: 'instagram-likes',
        description: 'Real Instagram likes for your posts. Fast delivery!',
        price: 1.00,
        category: instagramCategory._id,
        stock: 999999,
        deliveryType: 'manual',
        minQuantity: 50,
        maxQuantity: 50000,
      },
      // SMM - TikTok
      {
        name: 'TikTok Followers',
        slug: 'tiktok-followers',
        description: 'High-quality TikTok followers. Boost your profile!',
        price: 3.00,
        category: tiktokCategory._id,
        stock: 999999,
        deliveryType: 'manual',
        minQuantity: 100,
        maxQuantity: 100000,
      },
      {
        name: 'TikTok Views',
        slug: 'tiktok-views',
        description: 'Real TikTok views for your videos. Fast and reliable.',
        price: 0.50,
        category: tiktokCategory._id,
        stock: 999999,
        deliveryType: 'manual',
        minQuantity: 1000,
        maxQuantity: 1000000,
      },
    ];

    await Product.insertMany(products);
    console.log(`Created ${products.length} products`);

    // Create site settings
    await SiteSettings.create({
      siteName: 'FAMY.TECH',
      siteDescription: 'Premium Digital Marketplace - Games, SMM & More',
      primaryColor: '#00f0ff',
      secondaryColor: '#ffe600',
      accentColor: '#00f0ff',
      currency: 'USD',
      minDeposit: 1,
      maxDeposit: 1000,
      paymentMethods: ['crypto', 'paypal'],
      supportEmail: 'support@famy.tech',
      announcementText: 'Welcome to FAMY.TECH! Use code WELCOME10 for 10% off your first deposit!',
      announcementEnabled: true,
    });
    console.log('Created site settings');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📋 Login credentials:');
    console.log('   Admin: admin@famy.tech / admin123');
    console.log('   User:  test@famy.tech / test123');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seed();
