import React from 'react';

export default function Header() {
  return (
    <div className="relative w-[1440px] h-[1280px] bg-[#ffffff] clip-true">
      <div className="absolute top-[44px] left-[96px] text-[#1e1e1e] text-[24px] leading-[39.024px] font-quella font-normal">GREENMIND</div>
      <div className="flex flex-row gap-[48px] absolute top-[48px] left-[334px] font-poppins text-[18px] leading-[27px] font-medium">
        <div className="text-[#1e1e1e]">Home</div>
        <div className="text-[#1e1e1e] opacity-50">Products</div>
        <div className="text-[#1e1e1e] opacity-50">Contacts</div>
      </div>
      <div className="flex flex-row gap-[48px] items-center absolute top-[48px] left-[1128px]">
        <div className="relative w-[24px] h-[24px] clip-true">
          <img src="https://placehold.co/600x400?text=Image" className="absolute w-[22px] h-[22px] top-[2px] left-[0px] object-contain" />
        </div>
        <div className="relative w-[24px] h-[24px] clip-true">
          <img src="https://placehold.co/600x400?text=Image" className="absolute w-[18px] h-[18px] top-[3px] left-[3px] object-contain" />
        </div>
        <div className="relative w-[0px] h-[24px] border-l border-[#1e1e1e]"></div>
        <div className="relative w-[24px] h-[24px] clip-true">
          <img src="/assets/node-9-34.png" className="absolute w-full h-full object-contain" />
        </div>
      </div>
    </div>
  );
}