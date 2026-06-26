import Image, { type ImageProps } from "next/image";
import maanPortrait from "@/assets/maan-portrait.png";

type PortraitImageProps = Omit<ImageProps, "src" | "alt"> & {
  alt?: string;
};

export function PortraitImage({
  alt = "Maan — Fashion Designer",
  className,
  ...props
}: PortraitImageProps) {
  return (
    <Image
      src={maanPortrait}
      alt={alt}
      className={className}
      {...props}
    />
  );
}
