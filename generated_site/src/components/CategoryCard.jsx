import React from 'react';

export default function CategoryCard({ imageUrl, title, description, showButton }) {
  return (
    <div className="flex flex-col gap-[12px] items-center w-[352px] font-poppins">
      <div className="w-[352px] h-[512px] rounded-[12px] overflow-hidden clip-true">
        <img src={imageUrl} className="w-full h-full object-cover rounded-[12px]" />
      </div>
      <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-bold">{title}</div>
      {description && (
        <div className="w-[352px] text-center text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">{description}</div>
      )}
      {showButton && (
        <div className="flex flex-row gap-[10px] items-center px-[24px] py-[12px] rounded-[8px] bg-[#ffffff]">
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-medium text-center">Explore</div>
          <div className="relative w-[24px] h-[20px] clip-true">
            <img src="/assets/node-12-25.png" className="absolute w-full h-full object-contain" />
          </div>
        </div>
      )}
    </div>
  );
}