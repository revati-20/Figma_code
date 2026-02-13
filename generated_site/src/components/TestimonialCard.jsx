import React from 'react';

export default function TestimonialCard({ review, avatarUrl, name, role, rating }) {
  return (
    <div className="relative w-[800px] h-[330px] rounded-[12px] bg-[#c1dcdc] clip-true font-poppins">
      <div className="absolute top-[48px] left-[48px] w-[704px] text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-75">
        {review}
      </div>
      <div className="absolute top-[126px] left-[13px] w-[150px] h-[206px]">
        {avatarUrl && <img src={avatarUrl} className="absolute w-full h-full top-[0px] left-[0px] object-cover" />}
        <img src="/assets/node-15-10.png" className="absolute top-[62px] left-[35px] w-[48px] h-[41px] object-contain" />
      </div>
      <div className="flex flex-col gap-[0px] absolute top-[183px] left-[170px]">
        <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-bold">{name}</div>
        <div className="text-[#1e1e1e] text-[12px] leading-[18px] font-medium opacity-50">{role}</div>
      </div>
      {rating && (
        <div className="flex flex-row gap-[12px] items-center absolute top-[423px] left-[787px]">
          <div className="relative w-[20px] h-[20px] clip-true">
            <img src="/assets/node-15-15.png" className="absolute w-full h-full object-contain" />
          </div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-bold">{rating}</div>
        </div>
      )}
    </div>
  );
}