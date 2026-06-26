import Image, { type ImageProps } from "next/image";
import { assetPath } from "@/lib/asset-path";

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
      src={assetPath("/images/maan-portrait.png")}
      alt={alt}
      className={className}
      {...props}
    />
  );
}
