// lib/cloudflare-image.js
import imageMapping from "../../cloudflare-images-mapping.json";

export function getCloudflareImage(localPath, variant = "public") {
  // Normalize the path (remove leading slash, convert forward slashes)
  const normalizedPath = localPath
    .replace(/^\//, "") // Remove leading slash
    .replace(/\//g, "\\"); // Convert / to \ to match your JSON format

  // Look up the image in the mapping
  const imageData = imageMapping[normalizedPath];

  if (!imageData) {
    console.warn(`Image not found in Cloudflare mapping: ${localPath}`);
    return localPath; // Fallback to original path
  }

  // Return the Cloudflare URL
  return imageData.url;
}
