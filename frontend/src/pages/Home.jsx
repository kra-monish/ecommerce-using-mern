import { ArrowRight, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { api } from '../api/client';
import ProductCard from '../components/ProductCard';
import SectionTitle from '../components/SectionTitle';
import { fallbackProducts, testimonials } from '../data/content';
import { fallbackImage, sampleCategories } from '../data/catalog';

const heroImage = 'https://cdn.pixabay.com/photo/2022/07/06/04/54/indian-woman-7304344_1280.jpg';

export default function Home() {
  const [products, setProducts] = useState(fallbackProducts);
  const [categories, setCategories] = useState(sampleCategories);

  useEffect(() => {
    api.get('/products/featured').then(({ data }) => setProducts(data.length ? data : fallbackProducts)).catch(() => setProducts(fallbackProducts));
    api.get('/categories').then(({ data }) => setCategories(data.length ? data : sampleCategories)).catch(() => setCategories(sampleCategories));
  }, []);

  return (
    <>
      <section className="relative min-h-[calc(100vh-5rem)] overflow-hidden">
        <img src={heroImage} alt="Premium Indian handloom fabric" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-earth-800/85 via-earth-800/45 to-transparent" />
        <div className="container-pad relative flex min-h-[calc(100vh-5rem)] items-center pb-16 pt-10">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl text-earth-50">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold">Indian handloom atelier</p>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-tight md:text-7xl">Monish Handloom</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-earth-100">
              Earthy luxury sarees, dupattas, and home linens woven with patience, heritage, and modern refinement.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary bg-gold text-earth-800 hover:bg-earth-200">Shop collection <ArrowRight size={18} /></Link>
              <a href="#about" className="btn-secondary border-earth-50 text-earth-50 hover:bg-earth-50 hover:text-earth-800">Our craft</a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-pad py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {[['Authentic handloom', Leaf], ['Secure checkout', ShieldCheck], ['Free shipping over \u20B95,000', Truck]].map(([text, Icon]) => (
            <div key={text} className="surface flex items-center gap-4 p-5">
              <span className="rounded-full bg-leaf/10 p-3 text-leaf"><Icon /></span>
              <p className="font-semibold">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-pad py-12">
        <SectionTitle eyebrow="Featured" title="Woven With Occasion In Mind" text="Signature pieces selected for their drape, texture, and enduring craft value." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => <ProductCard key={product._id} product={product} />)}
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="container-pad">
          <SectionTitle eyebrow="Categories" title="Crafted Across Wardrobe And Home" />
          <div className="grid gap-5 md:grid-cols-4">
            {categories.map((category) => (
              <Link to={`/products?category=${category._id}`} key={category._id} className="group relative aspect-[4/5] overflow-hidden rounded-lg">
                <img
                  src={category.image || fallbackImage}
                  alt={category.name}
                  onError={(event) => {
                    event.currentTarget.src = fallbackImage;
                  }}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-earth-800/80 to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <h3 className="font-display text-2xl">{category.name}</h3>
                  <p className="mt-1 text-sm text-earth-100">{category.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="container-pad grid gap-10 py-20 md:grid-cols-2 md:items-center">
        <div className="overflow-hidden rounded-lg">
          <img src="https://cdn.pixabay.com/photo/2015/11/19/11/20/wedding-silk-paithani-saree-1050936_640.jpg" alt="Handloom weaving craft" className="h-full min-h-[420px] w-full object-cover" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">About Monish Handloom</p>
          <h2 className="mt-3 font-display text-4xl font-semibold">Tradition, edited for today.</h2>
          <p className="mt-5 leading-8 text-earth-600">
            We partner with artisan clusters to preserve handwoven techniques while creating pieces that feel quietly luxurious in modern wardrobes and homes.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            {['25+ weavers', '4 craft regions', '100% handloom'].map((item) => <div key={item} className="surface p-4 font-semibold">{item}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-earth-100 py-16">
        <div className="container-pad">
          <SectionTitle eyebrow="Testimonials" title="Loved By Collectors" />
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="surface p-6">
                <p className="leading-7 text-earth-700">“{item.text}”</p>
                <p className="mt-5 font-semibold text-vermilion">{item.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-pad py-16">
        <div className="surface grid gap-8 p-6 md:grid-cols-2 md:p-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">Contact</p>
            <h2 className="mt-3 font-display text-4xl">Need help choosing a weave?</h2>
            <p className="mt-4 text-earth-600">Our team can help with occasion styling, gifting, and custom bulk orders.</p>
          </div>
          <form className="grid gap-4">
            <input className="input" placeholder="Name" />
            <input className="input" placeholder="Email" type="email" />
            <textarea className="input min-h-28" placeholder="Message" />
            <button className="btn-primary" type="button">Send enquiry</button>
          </form>
        </div>
      </section>
    </>
  );
}
