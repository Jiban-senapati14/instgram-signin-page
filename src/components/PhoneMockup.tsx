import { useState, useEffect } from "react";

const PhoneMockup = () => {
  return (
    <div className="relative hidden lg:block">
      {/* Phone Frame Image */}
      <img
        src="https://static.cdninstagram.com/images/instagram/xig/homepage/phones/home-phones.png"
        alt="Phone mockup"
        className="w-[454px] h-[618px] object-contain"
      />
      {/* Image Container - positioned on the right phone */}
      <div className="absolute top-[63px] right-[48px] w-[209px] h-[454px] overflow-hidden rounded-[27px]">
        <img
          src="/mobile frame image.jpeg"
          alt="Mobile frame image"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
};

export default PhoneMockup;
