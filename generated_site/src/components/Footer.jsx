import React from 'react';

export default function Footer() {
  return (
    <div className="relative w-[1440px] h-[400px] top-[3616px] left-[0px] bg-[#c1dcdc] clip-true font-poppins">
      <div className="flex flex-col gap-[24px] items-center absolute top-[48px] left-[96px]">
        <div className="flex flex-col gap-[24px]">
          <div className="text-[#000000] text-[18px] leading-[29.268px] font-quella font-normal">GREENMIND </div>
          <div className="w-[189px] text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">We help you find your dream plant</div>
        </div>
        <div className="flex flex-row gap-[24px] items-center">
          <div className="relative w-[48px] h-[48px]">
            <div className="absolute w-full h-full rounded-full"></div>
            <img src="/assets/node-17-6.png" className="absolute top-[14px] left-[14px] w-[20px] h-[20px] object-contain" />
          </div>
          <div className="relative w-[48px] h-[48px]">
            <div className="absolute w-full h-full rounded-full"></div>
            <img src="/assets/node-17-8.png" className="absolute top-[14px] left-[14px] w-[20px] h-[20px] object-contain" />
          </div>
          <div className="relative w-[48px] h-[48px]">
            <div className="absolute w-full h-full rounded-full"></div>
            <img src="/assets/node-17-10.png" className="absolute top-[16px] left-[14px] w-[20px] h-[16px] object-contain" />
          </div>
        </div>
      </div>
      <div className="flex flex-row gap-[48px] absolute top-[48px] left-[892px]">
        <div className="flex flex-col gap-[24px]">
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-bold">Information</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">About</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">Product</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">Blog</div>
        </div>
        <div className="flex flex-col gap-[24px]">
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-bold">Company</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">Community</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">Career</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">Our story</div>
        </div>
        <div className="flex flex-col gap-[24px]">
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-bold">Contact</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">Getting Started</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">Pricing</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-normal opacity-50">Resources</div>
        </div>
      </div>
      <div className="absolute top-[325px] left-[97px] w-[429px] text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">
        2023 all Right Reserved Term of use GREENMIND
      </div>
    </div>
  );
}