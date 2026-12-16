/**
 * Storage Service Adapter
 * Currently converts uploaded image files to optimized local Data URLs for preview.
 * Stage 2: Swap uploadImages() implementation to upload to Supabase Storage bucket.
 */

const MAX_DIMENSION = 1200;

function resizeAndEncodeImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => resolve(event.target.result);
      img.onload = () => {
        const scale = Math.min(1, MAX_DIMENSION / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}

export const storageService = {
  /**
   * Upload multiple image files.
   * @param {FileList|File[]} files
   * @returns {Promise<string[]>} Array of accessible image URLs
   */
  async uploadProductImages(files) {
    const fileArray = Array.from(files || []);
    if (!fileArray.length) return [];

    // Future Stage 2:
    // Upload each file to `supabase.storage.from(SUPABASE_CONFIG.storageBucket).upload(...)`
    // and return the public URLs.
    const encoded = await Promise.all(fileArray.map(resizeAndEncodeImage));
    return encoded;
  },
};
