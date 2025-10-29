// components/CloudflareImage.jsx
import NextImage from "next/image"; // Rename Next.js Image
import { getCloudflareImage } from "@/lib/cloudflare-image";

export default function CloudflareImage({
  src,
  alt,
  variant = "public",
  className = "",
  width,
  height,
  ...props
}) {
  const cloudflareUrl = getCloudflareImage(src, variant);

  return (
    <NextImage // Use NextImage instead
      src={cloudflareUrl}
      alt={alt}
      width={width}
      height={height}
      className={className}
      {...props}
    />
  );
}
