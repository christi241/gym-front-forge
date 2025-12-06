import React from 'react';

const Card = ({ title, value, icon: Icon, children }) => {
  return (
    <div className='bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'>
      <div className='flex items-center justify-between'>
        <div>
          <p className='text-sm font-medium text-gray-500 dark:text-gray-400'>{title}</p>
          <p className='text-2xl font-bold text-gray-900 dark:text-white'>{value}</p>
        </div>
        {Icon && <Icon className='h-8 w-8 text-blue-500' />}
      </div>
      {children}
    </div>
  );
};

export default Card;