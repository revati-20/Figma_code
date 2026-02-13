import React from 'react';
import CategoryCard from './CategoryCard';

export default function CategoriesSection() {
  return (
    <div className="relative w-[1440px] h-[1024px] top-[1792px] left-[0px] font-poppins">
      <div className="flex flex-col gap-[12px] items-center absolute top-[0px] left-[589px]">
        <div className="text-[#1e1e1e] text-[32px] leading-[48px] font-bold">Categories</div>
        <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">Find what you are looking for</div>
      </div>
      <div className="absolute w-[1440px] h-[841px] top-[183px] left-[0px] bg-[#c1dcdc] flex flex-row justify-center gap-[24px] px-[96px] pt-[48px]">
        <div className="absolute top-[-48px] left-[96px]">
          <CategoryCard
            imageUrl="/assets/197bab182aa49da69d73d22095471e502f7c6bda.png"
            title="Natural Plants"
            showButton={false}
          />
        </div>
        <div className="absolute top-[48px] left-[544px]">
          <CategoryCard
            imageUrl="/assets/01d6d0aa64e1ea55a12a4d54aaf0fd8454f07b95.png"
            title="Plant Accessories"
            description="Horem ipsum dolor sit amet, consectetur adipiscing elit."
            showButton={true}
          />
        </div>
        <div className="absolute top-[-48px] left-[992px]">
          <CategoryCard
            imageUrl="/assets/9f60a3c9d3ceecbc064c6da1985a5e0e5da1f575.png"
            title="Artificial Plants"
            showButton={false}
          />
        </div>
      </div>
    </div>
  );
}