import React from 'react';
import TestimonialCard from './TestimonialCard';

export default function TestimonialSection() {
  return (
    <div className="relative w-[1440px] h-[800px] top-[2816px] left-[0px] font-poppins">
      <div className="absolute top-[96px] left-[96px] w-[457px] text-[#000000] text-[32px] leading-[48px] font-bold">
        What customers say about GREEMIND?
      </div>
      <div className="flex flex-row gap-[24px] absolute top-[240px] left-[96px]">
        <TestimonialCard
          review="Jorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos."
          avatarUrl="/assets/7ddff9d8cf9b778892f65f4d3cba97b3f6f58f07.png"
          name="John Doe"
          role="Youtuber"
          rating="4.5"
        />
        <div className="relative w-[800px] h-[330px] rounded-[12px] bg-[#c1dcdc] clip-true">
          <div className="absolute top-[48px] left-[48px] w-[704px] text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-75">
            Jorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vulputate libero et velit interdum, ac aliquet odio mattis. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos.
          </div>
          <div className="flex flex-col gap-[0px] absolute top-[183px] left-[170px]">
            <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-bold">John Doe</div>
            <div className="text-[#1e1e1e] text-[12px] leading-[18px] font-medium opacity-50">Youtuber</div>
          </div>
          <div className="absolute top-[138px] left-[29px] w-[128px] h-[192px]">
            <img src="/assets/d40128b1c2b479323f5a040c6f9ea61483d9e9c7.png" className="absolute w-full h-full top-[0px] left-[0px] object-cover" />
            <img src="/assets/node-15-28.png" className="absolute top-[50px] left-[19px] w-[48px] h-[41px] object-contain" />
          </div>
        </div>
      </div>
      <div className="flex flex-row gap-[6px] absolute top-[108px] left-[1260px]">
        <div className="w-[48px] h-[6px] rounded-[12px] bg-[#c1dcdc]"></div>
        <div className="w-[12px] h-[6px] rounded-[12px] bg-[#d9d9d9]"></div>
        <div className="w-[12px] h-[6px] rounded-[12px] bg-[#d9d9d9]"></div>
      </div>
    </div>
  );
}