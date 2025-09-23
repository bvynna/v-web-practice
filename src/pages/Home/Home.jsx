import React, { useState, useMemo } from 'react';
import { ProductCard } from '../../entities/product/ui/ProductCard';
import { Header } from '../../widgets/Header/Header';
import { Footer } from '../../widgets/Footer/Footer';
import { products } from '../../shared/config/products';

export const Home = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredProducts = useMemo(() => {
    if (!searchTerm.trim()) return products;

    return products.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );
  }, [searchTerm]);

  const hoodies = filteredProducts.filter((p) => p.category === 'hoodies');
  const shorts = filteredProducts.filter((p) => p.category === 'shorts');

  return (
    <div className='flex min-h-screen flex-col bg-gray-900 text-white'>
      <Header searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <main className='mx-auto w-full max-w-6xl flex-grow p-4'>
        <section className='mb-8'>
          <h2 className='mb-4 text-2xl font-bold'>Худи</h2>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {hoodies.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <section className='mb-8'>
          <h2 className='mb-4 text-2xl font-bold'>Шорты</h2>
          <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4'>
            {shorts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};
