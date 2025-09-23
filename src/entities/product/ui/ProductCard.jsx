import React from 'react';
import { useCartStore } from '../model/useCartStore';
import { getProductImage } from '../../../shared/config/productImages';

export const ProductCard = ({ product }) => {
  const { cart, likes, addToCart, removeFromCart, toggleLike } = useCartStore();

  const isInCart = cart.has(product.id);
  const isLiked = likes.has(product.id);

  const handleCartClick = () => {
    if (isInCart) {
      removeFromCart(product.id);
    } else {
      addToCart(product.id);
    }
  };

  const handleLikeClick = () => {
    toggleLike(product.id);
  };

  return (
    <div className='flex h-96 flex-col overflow-hidden rounded-lg bg-gray-800 p-4'>
      <div className='relative mb-3 h-48 overflow-hidden rounded'>
        <img
          src={getProductImage(product.id)}
          alt={product.name}
          className='h-full w-full object-cover'
        />
        <button
          onClick={handleLikeClick}
          className='bg-opacity-50 absolute top-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-black text-lg text-white'
        >
          {isLiked ? '❤️' : '🤍'}
        </button>
      </div>

      <div className='mb-2 flex justify-center gap-2'>
        {product.originalPrice && (
          <span className='text-sm text-gray-400 line-through'>{product.originalPrice}</span>
        )}
        <span className='font-bold text-white'>{product.price}</span>
      </div>

      <div className='mb-3 flex-grow text-center text-white'>{product.name}</div>

      <button
        onClick={handleCartClick}
        className={`w-full rounded px-4 py-2 ${
          isInCart ? 'bg-green-600 hover:bg-green-700' : 'bg-gray-700 hover:bg-gray-600'
        } text-white transition-colors`}
      >
        {isInCart ? 'В корзине' : 'В корзину'}
      </button>
    </div>
  );
};
