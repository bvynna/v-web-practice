import React from 'react';

export const Footer = () => {
  return (
    <footer className='mt-auto bg-gray-800 p-4'>
      <div className='mx-auto max-w-6xl'>
        <div className='hidden md:block'>
          <p className='text-gray-400'>
            © 2025 Магазин |{' '}
            <a href='/privacy' className='hover:text-white'>
              Политика и безопасность
            </a>{' '}
            |{' '}
            <a href='/cookies' className='hover:text-white'>
              Cookie
            </a>
          </p>
        </div>
        <div className='flex justify-around md:hidden'>
          <button className='flex flex-col items-center text-white'>
            <span>🏠</span>
            <span className='text-xs'>Главная</span>
          </button>
          <button className='flex flex-col items-center text-white'>
            <span>❤️</span>
            <span className='text-xs'>Избранное</span>
          </button>
          <button className='flex flex-col items-center text-white'>
            <span>🛒</span>
            <span className='text-xs'>Корзина</span>
          </button>
        </div>
      </div>
    </footer>
  );
};
