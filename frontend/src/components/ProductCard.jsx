import { Heart, ShoppingBag, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { mediaUrl } from '../api/client';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { fallbackImage } from '../data/catalog';
import { formatPrice } from '../utils/currency';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { toggle, isWished } = useWishlist();

  return (
    <motion.article whileHover={{ y: -6 }} className="group overflow-hidden rounded-lg border border-earth-100 bg-white shadow-sm transition hover:shadow-soft">
      <Link to={`/products/${product._id}`} className="block aspect-[4/5] overflow-hidden bg-earth-100">
        <img
          src={mediaUrl(product.images?.[0]) || fallbackImage}
          alt={product.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-widest text-leaf">{product.category?.name || 'Handloom'}</p>
            <Link to={`/products/${product._id}`} className="mt-1 block font-display text-lg font-semibold text-earth-800">{product.name}</Link>
            <p className="mt-1 line-clamp-1 text-sm text-earth-500">{product.work || product.weave || 'Handwoven artisan work'}</p>
          </div>
          <button onClick={() => toggle(product._id)} className="rounded-full p-2 hover:bg-earth-100" aria-label="Wishlist">
            <Heart size={18} className={isWished(product._id) ? 'fill-vermilion text-vermilion' : ''} />
          </button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-semibold">{formatPrice(product.price)}</p>
            {product.compareAtPrice && <p className="text-xs text-earth-400 line-through">{formatPrice(product.compareAtPrice)}</p>}
          </div>
          <p className="flex items-center gap-1 text-sm text-gold"><Star size={16} fill="currentColor" /> {product.rating || 4.8}</p>
        </div>
        <button onClick={() => addItem(product)} className="btn-primary w-full py-2"><ShoppingBag size={17} /> Add to cart</button>
      </div>
    </motion.article>
  );
}
