import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api, mediaUrl } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { fallbackImage, sampleProducts } from '../data/catalog';
import { formatPrice } from '../utils/currency';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: '' });
  const [reviewMessage, setReviewMessage] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const { user } = useAuth();
  const { addItem } = useCart();
  const { toggle, isWished } = useWishlist();

  useEffect(() => {
    const localProduct = sampleProducts.find((item) => item._id === id);
    api.get(`/products/${id}`).then(({ data }) => setProduct(data)).catch(() => setProduct(localProduct || null));
  }, [id]);

  const submitReview = async (event) => {
    event.preventDefault();
    setReviewSubmitting(true);
    setReviewMessage('');

    try {
      const { data } = await api.post(`/products/${product._id}/reviews`, {
        rating: Number(reviewForm.rating),
        comment: reviewForm.comment
      });
      setProduct(data);
      setReviewForm({ rating: 5, comment: '' });
      setReviewMessage('Review added. Thank you for sharing it.');
    } catch (error) {
      setReviewMessage(error.response?.data?.message || 'Could not save review right now.');
    } finally {
      setReviewSubmitting(false);
    }
  };

  if (!product) return <div className="container-pad py-20">Loading product...</div>;

  return (
    <section className="container-pad py-10">
      <div className="grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-lg bg-earth-100">
          <img
            src={mediaUrl(product.images?.[0]) || fallbackImage}
            alt={product.name}
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
            className="h-full max-h-[720px] w-full object-cover"
          />
        </div>
        <div className="lg:pt-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-vermilion">{product.category?.name}</p>
          <h1 className="mt-3 font-display text-5xl font-semibold">{product.name}</h1>
          <div className="mt-4 flex flex-wrap items-center gap-4">
            <p className="text-2xl font-semibold">{formatPrice(product.price)}</p>
            {product.compareAtPrice && <p className="text-earth-400 line-through">{formatPrice(product.compareAtPrice)}</p>}
            <p className="flex items-center gap-1 text-gold"><Star size={18} fill="currentColor" /> {product.rating || 0} ({product.numReviews || 0})</p>
          </div>
          <p className="mt-6 leading-8 text-earth-600">{product.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {['fabric', 'weave', 'work', 'color', 'care'].map((field) => (
              <div key={field} className="surface p-4">
                <dt className="text-xs uppercase tracking-widest text-earth-400">{field}</dt>
                <dd className="mt-1 font-semibold capitalize">{product[field] || 'Artisan selected'}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={() => addItem(product)} className="btn-primary"><ShoppingBag size={18} /> Add to cart</button>
            <button onClick={() => toggle(product._id)} className="btn-secondary"><Heart size={18} className={isWished(product._id) ? 'fill-vermilion text-vermilion' : ''} /> Wishlist</button>
          </div>
          <p className="mt-5 text-sm text-leaf">{product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}</p>
        </div>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="font-display text-3xl font-semibold">Customer reviews</h2>
          <div className="mt-5 grid gap-4">
            {product.reviews?.length ? product.reviews.map((review) => (
              <article key={review._id || `${review.name}-${review.comment}`} className="surface p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-semibold">{review.name}</p>
                  <p className="flex items-center gap-1 text-sm text-gold"><Star size={16} fill="currentColor" /> {review.rating}</p>
                </div>
                <p className="mt-3 leading-7 text-earth-600">{review.comment}</p>
                {review.createdAt && <p className="mt-3 text-xs text-earth-400">{new Date(review.createdAt).toLocaleDateString()}</p>}
              </article>
            )) : (
              <p className="surface p-5 text-earth-500">No reviews yet. Be the first to review this handloom piece.</p>
            )}
          </div>
        </div>

        <form onSubmit={submitReview} className="surface h-fit p-5">
          <h3 className="font-display text-2xl font-semibold">Write a review</h3>
          <select className="input mt-4" value={reviewForm.rating} onChange={(event) => setReviewForm({ ...reviewForm, rating: event.target.value })}>
            {[5, 4, 3, 2, 1].map((rating) => <option key={rating} value={rating}>{rating} stars</option>)}
          </select>
          <textarea
            className="input mt-3 min-h-32"
            placeholder="Share fabric feel, color, delivery, or room fit..."
            value={reviewForm.comment}
            onChange={(event) => setReviewForm({ ...reviewForm, comment: event.target.value })}
            required
            minLength={5}
          />
          <button className="btn-primary mt-4 w-full" disabled={!user || reviewSubmitting}>{reviewSubmitting ? 'Saving...' : 'Submit review'}</button>
          {!user && <p className="mt-3 text-sm text-earth-500">Please login to add a review.</p>}
          {reviewMessage && <p className="mt-3 text-sm text-leaf">{reviewMessage}</p>}
        </form>
      </div>
    </section>
  );
}
