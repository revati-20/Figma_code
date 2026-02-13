import React from 'react';

export default function HeroSection() {
  return (
    <div className="relative w-[1248px] h-[512px] top-[123px] left-[96px] rounded-[24px] bg-[#c1dcdc] clip-true font-poppins">
      <div className="flex flex-col gap-[48px] absolute top-[48px] left-[48px]">
        <div className="flex flex-col gap-[24px]">
          <div className="w-[512px] text-[#000000] text-[64px] leading-[64px] font-extrabold">Buy your dream plants</div>
          <div className="flex flex-row gap-[48px] items-center">
            <div className="flex flex-col gap-[0px]">
              <div className="text-[#1e1e1e] text-[32px] leading-[48px] font-medium">50+</div>
              <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-medium">Plant Species</div>
            </div>
            <div className="relative w-[0px] h-[64px] border-l border-[#1e1e1e]"></div>
            <div className="flex flex-col gap-[0px]">
              <div className="text-[#1e1e1e] text-[32px] leading-[48px] font-medium">100+</div>
              <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-medium">Customers</div>
            </div>
          </div>
        </div>
        <div className="relative w-[449px] h-[64px] rounded-[12px] bg-[#ffffff] clip-true">
          <div className="absolute top-[18px] left-[18px] text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">What are you looking for?</div>
          <div className="absolute top-[8px] left-[393px] w-[48px] h-[48px] rounded-[12px] bg-[#c1dcdc]"></div>
          <div className="relative w-[20px] h-[20px] top-[22px] left-[407px] clip-true">
            <img src="/assets/node-9-53.png" className="absolute w-full h-full object-contain" />
          </div>
        </div>
      </div>
      <div className="absolute top-[123px] left-[726px] w-[450px] h-[400px] bg-[#1e1e1e]"></div>
      <div className="relative w-[411px] h-[514px] top-[18px] left-[781px]">
        <img src="/assets/d50940bec736256eb1f7aea1945f94fa8929b37b.png" className="w-full h-full object-cover" />
      </div>
      <div className="relative w-[204px] h-[192px] top-[269px] left-[522px]">
        <img src="/assets/node-9-58.png" className="w-full h-full object-contain" />
      </div>
      <div className="relative w-[159px] h-[180px] top-[13px] left-[1085px]">
        <img src="/assets/node-9-59.png" className="w-full h-full object-contain" />
      </div>
    </div>
  );
}