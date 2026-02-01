// __mocks__/next/image.tsx
import React from "react";
import Image from "next/image";
const NextImage = ({
  src,
  alt,
  width,
  height,
  className,
  style,
  ...rest
}: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  style?: React.CSSProperties;
}) => {
  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={style}
      {...rest}
    />
  );
};

export default NextImage;
