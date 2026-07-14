const bcrypt = require('bcryptjs');
const User = require('../models/User');
const MenuItem = require('../models/MenuItem');
const Review = require('../models/Review');
const Gallery = require('../models/Gallery');

let isSeeded = false;
let isSeeding = false;

const seedData = async () => {
  if (isSeeded || isSeeding) {
    return;
  }
  isSeeding = true;
  try {
    // Check if admin user exists, if not seed
    const adminExists = await User.findOne({ email: 'admin@cafearoma.com' });
    if (!adminExists) {
      const hashedPassword = bcrypt.hashSync('adminpassword', 10);
      await User.create({
        username: 'Admin Aroma',
        email: 'admin@cafearoma.com',
        password: hashedPassword,
        role: 'admin',
        favorites: []
      });
      console.log('Seeded admin user: admin@cafearoma.com / adminpassword');
    }

    // Seed regular user
    const userExists = await User.findOne({ email: 'user@cafearoma.com' });
    if (!userExists) {
      const hashedPassword = bcrypt.hashSync('userpassword', 10);
      await User.create({
        username: 'John Doe',
        email: 'user@cafearoma.com',
        password: hashedPassword,
        role: 'user',
        favorites: []
      });
      console.log('Seeded demo user: user@cafearoma.com / userpassword');
    }

    // Check if menu items exist, if not seed
    const itemsCount = await MenuItem.countDocuments();
    if (itemsCount === 0) {
      const menuItems = [
        // Coffee
        {
          name: 'Classic Espresso',
          description: 'Rich, full-bodied espresso shot with a smooth golden crema. Made from premium roasted Arabica beans.',
          price: 180,
          category: 'Coffee',
          image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.8,
          reviewsCount: 42
        },
        {
          name: 'Signature Cappuccino',
          description: 'Espresso combined with equal parts steamed milk and deep layers of silky foam, finished with a dust of cocoa powder.',
          price: 240,
          category: 'Coffee',
          image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.9,
          reviewsCount: 88
        },
        {
          name: 'Caramel Macchiato',
          description: 'Freshly steamed milk with vanilla-flavored syrup, marked with espresso and topped with a decadent caramel drizzle.',
          price: 280,
          category: 'Coffee',
          image: 'https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.7,
          reviewsCount: 65
        },
        // Tea
        {
          name: 'Artisanal Masala Chai',
          description: 'Fragrant black tea brewed with a warming blend of ginger, cardamom, cinnamon, cloves, and whole milk.',
          price: 150,
          category: 'Tea',
          image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.9,
          reviewsCount: 112
        },
        {
          name: 'Organic Green Tea Matcha',
          description: 'Premium Japanese stone-ground matcha whisked into hot water or steamed milk for a creamy, antioxidant-rich cup.',
          price: 220,
          category: 'Tea',
          image: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.6,
          reviewsCount: 34
        },
        // Cold Beverages
        {
          name: 'Mint Mojito Refresher',
          description: 'Cooling fresh mint leaves, zesty lime juice, and sweet simple syrup topped with bubbly club soda and crushed ice.',
          price: 190,
          category: 'Cold Beverages',
          image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.7,
          reviewsCount: 51
        },
        // Shakes
        {
          name: 'Double Chocolate Fudge Shake',
          description: 'Thick, creamy milkshake blended with dark chocolate ganache, rich chocolate ice cream, and topped with whipped cream.',
          price: 250,
          category: 'Shakes',
          image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.9,
          reviewsCount: 95
        },
        // Sandwiches
        {
          name: 'Spicy Paneer Tikka Panini',
          description: 'Marinated cottage cheese cubes grilled with colorful bell peppers, spicy mint chutney, and molten mozzarella in sourdough.',
          price: 260,
          category: 'Sandwiches',
          image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.8,
          reviewsCount: 76
        },
        // Burgers
        {
          name: 'Cafe Aroma Special Burger',
          description: 'Crispy vegetable patty or grilled chicken breast layered with Swiss cheese, caramelized onions, heirloom tomatoes, and custom burger sauce.',
          price: 290,
          category: 'Burgers',
          image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.8,
          reviewsCount: 120
        },
        // Pizza
        {
          name: 'Wood-fired Margherita Pizza',
          description: 'Traditional thin-crust pizza topped with tangy San Marzano tomato sauce, fresh buffalo mozzarella, fragrant basil leaves, and extra virgin olive oil.',
          price: 380,
          category: 'Pizza',
          image: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.9,
          reviewsCount: 145
        },
        // Pasta
        {
          name: 'Tuscan Wild Mushroom Pasta',
          description: 'Fettuccine pasta tossed with sauteed wild porcini mushrooms, garlic, and fresh herbs in a luxurious truffle-infused cream sauce.',
          price: 360,
          category: 'Pasta',
          image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.7,
          reviewsCount: 68
        },
        // Desserts
        {
          name: 'Classic Italian Tiramisu',
          description: 'Layers of espresso-soaked ladyfingers and velvet mascarpone cream, generously dusted with Dutch cocoa powder.',
          price: 220,
          category: 'Desserts',
          image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.9,
          reviewsCount: 104
        },
        // Cakes
        {
          name: 'Red Velvet Royale',
          description: 'A slice of moist red velvet sponge layered with smooth cream cheese frosting, decorated with white chocolate curls.',
          price: 240,
          category: 'Cakes',
          image: 'https://images.unsplash.com/photo-1616260887585-1355cd52422a?auto=format&fit=crop&q=80&w=400',
          isAvailable: true,
          rating: 4.8,
          reviewsCount: 59
        }
      ];

      for (const item of menuItems) {
        await MenuItem.create(item);
      }
      console.log('Seeded menu items successfully.');
    }

    // Check if reviews exist, if not seed
    const reviewsCount = await Review.countDocuments();
    if (reviewsCount === 0) {
      const sampleReviews = [
        {
          username: 'Sarah Jenkins',
          rating: 5,
          comment: 'The cappuccino here is next level! The foam was so smooth and the coffee itself had this amazing caramel undertone. I love the rustic wood interior, it feels so warm and cozy. Highly recommended!'
        },
        {
          username: 'Michael Chen',
          rating: 5,
          comment: 'Incredible food and service! We tried the Margherita Pizza and the Spicy Paneer Tikka Sandwich. Everything was freshly made and flavorful. The staff was incredibly friendly and attentive.'
        },
        {
          username: 'Emily Roberts',
          rating: 4,
          comment: 'Cafe Aroma has become my go-to spot for remote work. The atmosphere is quiet, the internet is fast, and the Masala Chai is outstanding. Sometimes gets crowded in the evenings, but totally worth it.'
        }
      ];

      for (const review of sampleReviews) {
        await Review.create(review);
      }
      console.log('Seeded customer reviews successfully.');
    }

    // Check if gallery items exist, if not seed
    const galleryCount = await Gallery.countDocuments();
    if (galleryCount === 0) {
      const defaultImages = [
        {
          title: 'Latte Art Masterpiece',
          category: 'Coffee',
          url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
          desc: 'Our barista pouring a perfect rosetta onto a velvet latte cup.'
        },
        {
          title: 'Espresso Extraction',
          category: 'Coffee',
          url: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=600',
          desc: 'Double shot of Arabica pulling thick golden crema.'
        },
        {
          title: 'Truffle Mushroom Fettuccine',
          category: 'Food',
          url: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=600',
          desc: 'Fresh handmade pasta in wild porcini cream sauce.'
        },
        {
          title: 'Aroma Mahogany Bar',
          category: 'Interior',
          url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=600',
          desc: 'Our signature lounge bar crafted from rich polished mahogany.'
        },
        {
          title: 'Red Velvet Royale Slice',
          category: 'Food',
          url: 'https://images.unsplash.com/photo-1616260887585-1355cd52422a?auto=format&fit=crop&q=80&w=600',
          desc: 'Moist red velvet sponge with smooth cream cheese frosting.'
        },
        {
          title: 'Barista Siphon Workshop',
          category: 'Events',
          url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=600',
          desc: 'Monthly coffee-brewing workshops led by our master baristas.'
        },
        {
          title: 'Cozy Library Lounge',
          category: 'Interior',
          url: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&q=80&w=600',
          desc: 'Soft couches, warm lights, and custom books for remote working.'
        },
        {
          title: 'Acoustic Guitar Night',
          category: 'Events',
          url: 'https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&q=80&w=600',
          desc: 'Weekly live acoustic performance supporting local musicians.'
        }
      ];

      for (const img of defaultImages) {
        await Gallery.create(img);
      }
      console.log('Seeded gallery items successfully.');
    }
    isSeeded = true;
  } catch (error) {
    console.error('Error seeding data:', error);
  } finally {
    isSeeding = false;
  }
};

module.exports = seedData;
