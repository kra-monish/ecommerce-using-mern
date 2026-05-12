import '../config/env.js';
import mongoose from 'mongoose';
import slugify from 'slugify';
import { connectDB } from '../config/db.js';
import Category from '../models/Category.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

const images = {
  silk: 'https://cdn.pixabay.com/photo/2020/12/13/20/27/woman-5829242_640.jpg',
  cotton: 'https://cdn.pixabay.com/photo/2015/04/22/15/08/saree-734917_1280.jpg',
  saree: 'https://cdn.pixabay.com/photo/2015/11/19/11/20/wedding-silk-paithani-saree-1050936_640.jpg',
  shawl: 'https://cdn.pixabay.com/photo/2022/07/06/04/54/indian-woman-7304344_1280.jpg',
  tussar: 'https://cdn.pixabay.com/photo/2020/12/13/20/27/woman-5829236_640.jpg',
  ikat: 'https://cdn.pixabay.com/photo/2023/06/13/07/36/woman-8060193__340.jpg',
  home: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=1200&q=80',
  cushion: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80',
  kaleen: 'https://cdn.pixabay.com/photo/2016/11/19/15/50/chair-1840011_1280.jpg',
  dhurrie: 'https://cdn.pixabay.com/photo/2016/11/29/03/53/house-1867187_1280.jpg',
  rug: 'https://cdn.pixabay.com/photo/2017/08/27/10/16/interior-2685521_1280.jpg',
  jute: 'https://cdn.pixabay.com/photo/2017/03/28/12/10/chairs-2181947_1280.jpg'
};

const reviews = [
  {
    name: 'Anita Sharma',
    rating: 5,
    comment: 'Beautiful finish and the colors look premium in the room.'
  },
  {
    name: 'Rohit Mehra',
    rating: 4,
    comment: 'Good quality weaving and fair pricing for a handloom piece.'
  }
];

const run = async () => {
  await connectDB();
  let admin = await User.findOne({ email: 'admin@monishhandloom.com' });
  if (!admin) {
    admin = await User.create({
      name: 'Monish Admin',
      email: 'admin@monishhandloom.com',
      password: 'Admin@12345',
      role: 'admin'
    });
  }

  const categoryImages = [images.saree, images.cotton, images.shawl, images.home, images.kaleen];
  const categories = await Promise.all(
    ['Silk Sarees', 'Cotton Sarees', 'Dupattas', 'Home Linens', 'Kaleen & Rugs'].map((name, index) => Category.findOneAndUpdate(
      { slug: slugify(name, { lower: true, strict: true }) },
      {
      name,
      slug: slugify(name, { lower: true, strict: true }),
      description: 'Handwoven pieces crafted by skilled Indian artisans.',
      image: categoryImages[index],
      isFeatured: true
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ))
  );

  const products = [
    {
      name: 'Kanchipuram Temple Border Saree',
      slug: 'kanchipuram-temple-border-saree',
      description: 'A lustrous silk saree with a traditional temple border, woven for weddings and heirloom occasions.',
      price: 12999,
      compareAtPrice: 15999,
      images: [images.silk],
      category: categories[0]._id,
      fabric: 'Pure silk',
      weave: 'Kanchipuram',
      work: 'Antique zari temple border',
      color: 'Deep maroon and antique gold',
      care: 'Dry clean only',
      stock: 12,
      rating: 4.9,
      numReviews: 36,
      tags: ['silk', 'bridal', 'handloom'],
      isFeatured: true
    },
    {
      name: 'Jamdhani Cotton Saree',
      slug: 'jamdhani-cotton-saree',
      description: 'Airy cotton Jamdhani with delicate floral motifs for warm-weather elegance and daily grace.',
      price: 5499,
      images: [images.cotton],
      category: categories[1]._id,
      fabric: 'Fine cotton',
      weave: 'Jamdhani',
      work: 'Handwoven floral motifs',
      color: 'Ivory and indigo',
      care: 'Gentle hand wash',
      stock: 20,
      rating: 4.8,
      numReviews: 28,
      tags: ['cotton', 'jamdhani', 'saree'],
      isFeatured: true
    },
    {
      name: 'Banarasi Silk Dupatta',
      slug: 'banarasi-silk-dupatta',
      description: 'A regal Banarasi dupatta finished with zari accents and a soft fall over festive ensembles.',
      price: 3299,
      images: [images.saree],
      category: categories[2]._id,
      fabric: 'Silk blend',
      weave: 'Banarasi',
      work: 'Floral zari butta work',
      color: 'Emerald and gold',
      care: 'Dry clean recommended',
      stock: 18,
      rating: 4.7,
      numReviews: 19,
      tags: ['dupatta', 'banarasi', 'zari'],
      isFeatured: true
    },
    {
      name: 'Handwoven Table Runner',
      slug: 'handwoven-table-runner',
      description: 'A textured cotton table runner that brings artisanal warmth to contemporary dining spaces.',
      price: 1899,
      images: [images.shawl],
      category: categories[3]._id,
      fabric: 'Organic cotton',
      weave: 'Plain handloom',
      work: 'Textured stripe work',
      color: 'Terracotta and flax',
      care: 'Machine wash cold',
      stock: 35,
      rating: 4.6,
      numReviews: 14,
      tags: ['home', 'linen', 'cotton'],
      isFeatured: true
    },
    {
      name: 'Tussar Silk Hand Block Saree',
      slug: 'tussar-silk-hand-block-saree',
      description: 'Textured Tussar silk saree finished with subtle hand block accents and a quiet festive sheen.',
      price: 8999,
      compareAtPrice: 10999,
      images: [images.tussar],
      category: categories[0]._id,
      fabric: 'Tussar silk',
      weave: 'Handloom silk',
      work: 'Hand block printed pallu',
      color: 'Sand beige and madder red',
      care: 'Dry clean only',
      stock: 9,
      rating: 4.8,
      numReviews: 22,
      tags: ['tussar', 'silk', 'block print'],
      isFeatured: true
    },
    {
      name: 'Pochampally Ikat Cotton Saree',
      slug: 'pochampally-ikat-cotton-saree',
      description: 'Crisp cotton saree with geometric Ikat patterns, woven for everyday comfort with statement character.',
      price: 4699,
      compareAtPrice: 5999,
      images: [images.ikat],
      category: categories[1]._id,
      fabric: 'Cotton',
      weave: 'Pochampally Ikat',
      work: 'Resist-dyed geometric pattern',
      color: 'Indigo, rust, and cream',
      care: 'Cold wash with mild detergent',
      stock: 16,
      rating: 4.6,
      numReviews: 17,
      tags: ['ikat', 'cotton', 'saree'],
      isFeatured: false
    },
    {
      name: 'Kalamkari Cotton Dupatta',
      slug: 'kalamkari-cotton-dupatta',
      description: 'Soft cotton dupatta with Kalamkari-inspired artwork, made to pair beautifully with solid kurtas.',
      price: 2199,
      compareAtPrice: 2899,
      images: [images.shawl],
      category: categories[2]._id,
      fabric: 'Cotton',
      weave: 'Handloom cotton',
      work: 'Kalamkari-style printed artwork',
      color: 'Earth red, black, and beige',
      care: 'Hand wash separately',
      stock: 24,
      rating: 4.5,
      numReviews: 11,
      tags: ['dupatta', 'cotton', 'kalamkari'],
      isFeatured: false
    },
    {
      name: 'Handloom Cushion Cover Set',
      slug: 'handloom-cushion-cover-set',
      description: 'Set of two cushion covers with woven texture and earthy tones for a calm premium living space.',
      price: 1499,
      compareAtPrice: 1999,
      images: [images.cushion],
      category: categories[3]._id,
      fabric: 'Cotton slub',
      weave: 'Textured handloom',
      work: 'Stripe and dobby texture',
      color: 'Olive, natural, and rust',
      care: 'Gentle machine wash',
      stock: 30,
      rating: 4.7,
      numReviews: 13,
      tags: ['home', 'cushion', 'decor'],
      isFeatured: false
    },
    {
      name: 'Kashmiri Walnut Hand-Knotted Kaleen',
      slug: 'kashmiri-walnut-hand-knotted-kaleen',
      description: 'A premium hand-knotted kaleen with warm walnut tones, floral borders, and a dense living-room pile.',
      price: 24999,
      compareAtPrice: 29999,
      images: [images.kaleen],
      category: categories[4]._id,
      fabric: 'Wool and cotton foundation',
      weave: 'Hand-knotted Kashmiri weave',
      work: 'Floral border and medallion work',
      color: 'Walnut, ivory, and muted gold',
      care: 'Vacuum gently and dry clean',
      stock: 6,
      rating: 4.9,
      numReviews: reviews.length,
      reviews,
      tags: ['kaleen', 'carpet', 'rug', 'kashmiri', 'wool'],
      isFeatured: true
    },
    {
      name: 'Jaipur Flatweave Cotton Dhurrie',
      slug: 'jaipur-flatweave-cotton-dhurrie',
      description: 'A lightweight flatweave dhurrie with earthy stripes, perfect for bedrooms and reading corners.',
      price: 6499,
      compareAtPrice: 7999,
      images: [images.dhurrie],
      category: categories[4]._id,
      fabric: 'Cotton',
      weave: 'Flatweave dhurrie',
      work: 'Handwoven stripe pattern',
      color: 'Sand, rust, charcoal, and cream',
      care: 'Spot clean and sun dry',
      stock: 15,
      rating: 4.7,
      numReviews: reviews.length,
      reviews,
      tags: ['dhurrie', 'kaleen', 'rug', 'cotton'],
      isFeatured: true
    },
    {
      name: 'Bhadohi Wool Carpet',
      slug: 'bhadohi-wool-carpet',
      description: 'A soft Bhadohi wool carpet with understated geometry and a quiet premium look for formal living spaces.',
      price: 17999,
      compareAtPrice: 21999,
      images: [images.rug],
      category: categories[4]._id,
      fabric: 'New Zealand wool blend',
      weave: 'Hand-tufted Bhadohi carpet',
      work: 'Subtle geometric pile work',
      color: 'Oatmeal, charcoal, and sage',
      care: 'Professional carpet cleaning',
      stock: 8,
      rating: 4.8,
      numReviews: reviews.length,
      reviews,
      tags: ['bhadohi', 'wool', 'carpet', 'kaleen'],
      isFeatured: false
    },
    {
      name: 'Natural Jute Area Rug',
      slug: 'natural-jute-area-rug',
      description: 'A sturdy natural jute rug with artisanal texture for dining rooms, balconies, and calm earthy interiors.',
      price: 4999,
      compareAtPrice: 6299,
      images: [images.jute],
      category: categories[4]._id,
      fabric: 'Natural jute',
      weave: 'Braided handloom weave',
      work: 'Textured concentric pattern',
      color: 'Natural beige and flax',
      care: 'Vacuum regularly, avoid soaking',
      stock: 18,
      rating: 4.6,
      numReviews: reviews.length,
      reviews,
      tags: ['jute', 'rug', 'kaleen', 'home'],
      isFeatured: false
    },
    {
      name: 'Panipat Wool Stripe Dhurrie',
      slug: 'panipat-wool-stripe-dhurrie',
      description: 'A warm wool dhurrie with handwoven stripe work, made for bedrooms, lounges, and winter seating corners.',
      price: 8499,
      compareAtPrice: 10499,
      images: [images.dhurrie],
      category: categories[4]._id,
      fabric: 'Wool and cotton',
      weave: 'Flatweave dhurrie',
      work: 'Handwoven stripe pattern',
      color: 'Charcoal, rust, and ivory',
      care: 'Vacuum gently and spot clean',
      stock: 10,
      rating: 4.7,
      numReviews: reviews.length,
      reviews,
      tags: ['dhurrie', 'panipat', 'wool', 'rug'],
      isFeatured: true
    },
    {
      name: 'Block Print Cotton Dhurrie',
      slug: 'block-print-cotton-dhurrie',
      description: 'A lightweight cotton dhurrie with block-print inspired motifs for balconies, study rooms, and casual spaces.',
      price: 3999,
      compareAtPrice: 5299,
      images: [images.rug],
      category: categories[4]._id,
      fabric: 'Cotton',
      weave: 'Flat cotton weave',
      work: 'Block-print inspired motif work',
      color: 'Indigo, cream, and madder',
      care: 'Hand wash cold and dry flat',
      stock: 22,
      rating: 4.5,
      numReviews: reviews.length,
      reviews,
      tags: ['dhurrie', 'cotton', 'block print', 'rug'],
      isFeatured: false
    }
  ];

  await Promise.all(
    products.map((product) => Product.findOneAndUpdate(
      { slug: product.slug },
      { ...product, isActive: true },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    ))
  );

  console.log(`Seed complete. Admin: ${admin.email}`);
  await mongoose.connection.close();
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
