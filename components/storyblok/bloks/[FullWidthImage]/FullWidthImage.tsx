import React from 'react';
import { storyblokEditable } from "@storyblok/react";

interface FullWidthImageProps {
  blok: any; 
}

const FullWidthImage: React.FC<FullWidthImageProps> = ({ blok }) => {

  return (
    <div className={`my-3`} {...storyblokEditable(blok)}>
      <div className={`container mx-auto px-6 py-24`}>
        blok
      </div>
    </div>
  )
};

export default FullWidthImage;
