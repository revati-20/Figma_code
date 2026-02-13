import React from 'react';
import FeatureCard from './FeatureCard';

export default function AboutUsSection() {
  return (
    <div className="relative w-[1440px] h-[512px] top-[1280px] left-[0px] pt-[0px] pb-[0px] pr-[0px] pl-[0px] flex flex-col items-center">
      <div className="flex flex-col gap-[48px] items-center absolute top-[-1px] left-[96px] w-[1248px]">
        <div className="flex flex-col gap-[12px] items-center">
          <div className="text-[#1e1e1e] text-[32px] leading-[48px] font-bold">About us</div>
          <div className="text-[#1e1e1e] text-[18px] leading-[27px] font-medium opacity-50">Order now and appreciate the beauty of nature</div>
        </div>
        <div className="flex flex-row gap-[24px] font-poppins">
          <FeatureCard
            iconUrl="/assets/node-10-97.png"
            title="Large Assortment"
            description="we offer many different types of products with fewer variations in each category."
          />
          <FeatureCard
            iconUrl="/assets/node-10-122.png"
            title="Fast & Free Shipping"
            description="4-day or less delivery time, free shipping and an expedited delivery option."
          />
          <FeatureCard
            iconUrl="/assets/node-10-123.png"
            title="24/7 Support"
            description="answers to any business related inquiry 24/7 and in real-time."
          />
        </div>
      </div>
    </div>
  );
}