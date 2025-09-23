import React from 'react';

export const Header = ({ searchTerm, onSearchChange }) => {
  return (
    <header className='sticky top-0 z-50 bg-gray-800 p-3'>
      <nav className='mx-auto flex max-w-6xl items-center justify-between'>
        <button className='text-xl text-white'>🏠</button>
        <input
          type='text'
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder='Поиск...'
          className='w-64 rounded px-3 py-2 text-center'
        />
        <div className='flex gap-3'>
          <button className='text-xl text-white'>❤️</button>
          <button className='text-xl text-white'>🛒</button>
        </div>
      </nav>
    </header>
  );
};
