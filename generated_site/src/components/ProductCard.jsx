import React from 'react';

export default function ProductCard({ imageUrl, name, price }) {
  return (
    <div className="flex flex-col gap-[12px] w-[299px] font-poppins">
      <div className="w-[299px] h-[363px] rounded-[12px] overflow-hidden clip-true">
        <img src={imageUrl} className="w-full h-full object-cover rounded-[12px]" />
      </div>
      <div className="flex flex-col gap-[7px]">
        <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-medium">{name}</div>
        <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">{price}</div>
      </div>
    </div>
  );
}