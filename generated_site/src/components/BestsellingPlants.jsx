import React from 'react';
import ProductCard from './ProductCard';

export default function BestsellingPlants() {
  return (
    <div className="relative w-[1440px] h-[1280px] top-[0px] left-[0px] pt-[732px] pb-[104px] pr-[96px] pl-[96px] flex flex-row gap-[48px]">
      <div className="flex flex-col gap-[24px] w-[256px]">
        <div className="flex flex-col gap-[12px]">
          <div className="w-[256px] text-[#1e1e1e] text-[32px] leading-[48px] font-bold">Best Selling Plants</div>
          <div className="w-[196px] text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">Easiest way to healthy life by buying your favorite plants</div>
        </div>
        <div className="flex flex-row gap-[10px] items-center px-[24px] py-[12px] rounded-[8px] bg-[#c1dcdc] font-poppins">
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-medium">See more</div>
          <div className="relative w-[24px] h-[20px] clip-true">
            <img src="/assets/node-9-66.png" className="absolute w-full h-full object-contain" />
          </div>
        </div>
      </div>
      <ProductCard
        imageUrl="/assets/57bab05bafc2cf7eaa4157cd0c2dc097b2beffd3.png"
        name="Natural Plants"
        price="₱ 1,400.00"
      />
      <ProductCard
        imageUrl="/assets/5e9f09f46894f95b73dd52943a365198ba6bae84.png"
        name="Artificial Plants"
        price="₱ 900.00"
      />
      <ProductCard
        imageUrl="/assets/eadaa03686d4b833f735c4c72b3f84a9417bb272.png"
        name="Artificial Plants"
        price="₱ 3,500.00"
      />
    </div>
  );
}