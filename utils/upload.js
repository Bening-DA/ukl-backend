import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Buat folder uploads jika belum ada
const createUploadsFolder = () => {
  const uploadDir = 'uploads';
  if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
  }
  return uploadDir;
};

// Konfigurasi storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = createUploadsFolder();
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Format: timestamp-randomnumber-originalname
    const timestamp = Date.now();
    const randomNumber = Math.round(Math.random() * 1e9);
    const originalName = path.parse(file.originalname).name;
    const ext = path.extname(file.originalname).toLowerCase();
    
    // Replace spasi dengan dash
    const safeName = originalName.replace(/\s+/g, '-');
    
    const filename = `coffee-${timestamp}-${randomNumber}-${safeName}${ext}`;
    cb(null, filename);
  }
});

// Filter file (hanya gambar)
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (mimetype && extname) {
    return cb(null, true);
  } else {
    cb(new Error('Hanya file gambar yang diizinkan! (jpeg, jpg, png, gif, webp)'));
  }
};

// Inisialisasi multer
const upload = multer({
  storage: storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  },
  fileFilter: fileFilter
});

// Middleware khusus untuk upload gambar menu
export const uploadMenuImage = upload.single('image');

// Middleware untuk multiple images (jika perlu)
export const uploadMultipleImages = upload.array('images', 5); // max 5 files

// Helper untuk menghapus file
export const deleteFile = (filename) => {
  if (!filename) return;
  
  const filePath = path.join('uploads', filename);
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
    console.log(`Deleted file: ${filename}`);
  }
};

// Helper untuk mendapatkan URL file
export const getFileUrl = (filename) => {
  if (!filename) return null;
  
  const baseUrl = process.env.BASE_URL || 'http://localhost:3000';
  return `${baseUrl}/uploads/${filename}`;
};

// Helper untuk validasi file
export const validateImage = (file) => {
  if (!file) {
    return { valid: false, error: 'Tidak ada file yang diupload' };
  }

  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
  
  if (!allowedTypes.includes(file.mimetype)) {
    return { valid: false, error: 'Format file tidak didukung' };
  }

  if (file.size > 5 * 1024 * 1024) {
    return { valid: false, error: 'Ukuran file terlalu besar (max 5MB)' };
  }

  return { valid: true, error: null };
};

export default upload;