import React from 'react';

export default function FeatureCard({ iconUrl, title, description }) {
  return (
    <div className="flex flex-col gap-[12px] items-center w-[400px] font-poppins">
      <div className="flex flex-col gap-[24px] items-center">
        <div className="relative w-[96px] h-[96px]">
          <div className="absolute w-full h-full rounded-full bg-[#c1dcdc]"></div>
          {iconUrl && <img src={iconUrl} className="absolute top-[28px] left-[28px] w-[40px] h-[40px] object-contain" />}
        </div>
        <div className="text-[#000000] text-[18px] leading-[27px] font-bold">{title}</div>
      </div>
      <div className="w-[400px] text-center text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">{description}</div>
    </div>
  );
}