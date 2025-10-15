const fs = require("fs");
const path = require("path");
const FormData = require("form-data");
const axios = require("axios");

// Your Cloudflare credentials
const CLOUDFLARE_ACCOUNT_ID = "21eee0b3ae359e610ef5cf2dd81e3271";
const CLOUDFLARE_API_TOKEN = "eWPnIQT0EaNe9EL_4Twfwa6RjKvItxT4u5KAAhVD";
const UPLOAD_URL = `https://api.cloudflare.com/client/v4/accounts/${CLOUDFLARE_ACCOUNT_ID}/images/v1`;

// Path to your images folder
const IMAGES_DIR = path.join(__dirname, "public", "images");

// Function to get all image files from directory
function getAllImageFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);

  files.forEach((file) => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      // Recursively get images from subdirectories
      getAllImageFiles(filePath, fileList);
    } else {
      // Check if file is an image
      const ext = path.extname(file).toLowerCase();
      if ([".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"].includes(ext)) {
        fileList.push(filePath);
      }
    }
  });

  return fileList;
}

// Function to upload a single image
async function uploadImage(filePath) {
  try {
    const form = new FormData();
    const fileStream = fs.createReadStream(filePath);
    const fileName = path.basename(filePath);

    // Add file to form
    form.append("file", fileStream, fileName);

    // Optional: Add metadata
    // form.append('metadata', JSON.stringify({ originalPath: filePath }));

    const response = await axios.post(UPLOAD_URL, form, {
      headers: {
        ...form.getHeaders(),
        Authorization: `Bearer ${CLOUDFLARE_API_TOKEN}`,
      },
    });

    if (response.data.success) {
      const imageId = response.data.result.id;
      const variants = response.data.result.variants;

      console.log(`✓ Uploaded: ${fileName}`);
      console.log(`  Image ID: ${imageId}`);
      console.log(`  Public URL: ${variants[0]}`);

      return {
        success: true,
        fileName,
        imageId,
        variants,
        originalPath: filePath,
      };
    } else {
      console.error(`✗ Failed: ${fileName}`, response.data.errors);
      return { success: false, fileName, error: response.data.errors };
    }
  } catch (error) {
    console.error(
      `✗ Error uploading ${path.basename(filePath)}:`,
      error.message
    );
    return {
      success: false,
      fileName: path.basename(filePath),
      error: error.message,
    };
  }
}

// Main upload function
async function uploadAllImages() {
  console.log("🚀 Starting Cloudflare Images upload...\n");

  // Check if images directory exists
  if (!fs.existsSync(IMAGES_DIR)) {
    console.error(`❌ Images directory not found: ${IMAGES_DIR}`);
    return;
  }

  // Get all image files
  const imageFiles = getAllImageFiles(IMAGES_DIR);
  console.log(`📁 Found ${imageFiles.length} images to upload\n`);

  if (imageFiles.length === 0) {
    console.log("No images found to upload.");
    return;
  }

  // Upload images one by one
  const results = [];
  for (let i = 0; i < imageFiles.length; i++) {
    console.log(`[${i + 1}/${imageFiles.length}] Uploading...`);
    const result = await uploadImage(imageFiles[i]);
    results.push(result);

    // Add small delay to avoid rate limiting
    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  // Save mapping to JSON file
  const successfulUploads = results.filter((r) => r.success);
  const mapping = {};

  successfulUploads.forEach((upload) => {
    const relativePath = path.relative(
      path.join(__dirname, "public"),
      upload.originalPath
    );
    mapping[relativePath] = {
      imageId: upload.imageId,
      url: upload.variants[0],
      variants: upload.variants,
    };
  });

  // Save to cloudflare-images-mapping.json
  fs.writeFileSync(
    path.join(__dirname, "cloudflare-images-mapping.json"),
    JSON.stringify(mapping, null, 2)
  );

  console.log("\n" + "=".repeat(50));
  console.log(`✅ Successfully uploaded: ${successfulUploads.length}`);
  console.log(`❌ Failed: ${results.length - successfulUploads.length}`);
  console.log(`📄 Mapping saved to: cloudflare-images-mapping.json`);
  console.log("=".repeat(50));
}

// Run the upload
uploadAllImages().catch(console.error);
