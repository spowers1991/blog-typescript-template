import React from 'react';
import { storyblokEditable } from "@storyblok/react";

interface SwiperProps {
  blok: any; 
}

const Swiper: React.FC<SwiperProps> = ({ blok }) => {

  return (
    <div className={`my-3`} {...storyblokEditable(blok)}>
      <div className={`container mx-auto px-6 py-24`}>
        Blok
      </div>
    </div>
  )
};

export default Swiper;
