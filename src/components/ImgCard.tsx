import React from 'react';

interface ImgCardProps {
  name: string;
  url: string;
  price: number | string;
  volume: number | string;
  marketCap: number | string;
}

const ImgCard: React.FC<ImgCardProps> = ({ name, url, price, volume, marketCap }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center w-64 hover:scale-105 transition-transform">
      <img
        src={url}
        alt={name}
        className="w-20 h-20 object-contain mb-2"
      />
      <h2 className="text-lg font-semibold text-gray-800">{name}</h2>
      <p className="text-gray-600">💰 Price: ₹{Number(price).toLocaleString()}</p>
      <p className="text-gray-600">📊 Volume: {Number(volume).toLocaleString()}</p>
      <p className="text-gray-600">🏦 Market Cap: ₹{Number(marketCap).toLocaleString()}</p>
    </div>
  );
};

export default ImgCard;
