import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "./firebase";

/**
 * Upload an image to Firebase Storage
 * @param {File} file - The file to upload
 * @param {string} folder - The folder to upload to (e.g., "posts", "covers")
 * @returns {Promise<string>} - The download URL of the uploaded file
 */
export const uploadImage = async (file, folder = "covers") => {
  if (!file) throw new Error("No file provided");

  // Create a unique filename with timestamp
  const timestamp = Date.now();
  const fileName = `${folder}/${timestamp}_${file.name}`;
  const storageRef = ref(storage, fileName);

  // Upload the file
  const snapshot = await uploadBytes(storageRef, file, {
    contentType: file.type,
  });

  // Get the download URL
  const downloadURL = await getDownloadURL(snapshot.ref);
  return downloadURL;
};

/**
 * Delete an image from Firebase Storage
 * @param {string} url - The URL of the image to delete
 */
export const deleteImage = async (url) => {
  if (!url || !url.includes("firebase")) return;

  try {
    // Extract the path from the URL
    const baseUrl = "https://firebasestorage.googleapis.com/v0/b/";
    if (url.includes(baseUrl)) {
      const pathStart = url.indexOf("/o/") + 3;
      const pathEnd = url.indexOf("?");
      const encodedPath = url.substring(pathStart, pathEnd);
      const path = decodeURIComponent(encodedPath);

      const storageRef = ref(storage, path);
      await deleteObject(storageRef);
    }
  } catch (error) {
    console.error("Error deleting image:", error);
    // Don't throw - image deletion is not critical
  }
};

const storageService = {
  uploadImage,
  deleteImage,
};

export default storageService;
