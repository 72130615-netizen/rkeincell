const path = require('path');
const fs = require('fs');
const multer = require('multer');

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function makeStorage(subfolder) {
  return multer.diskStorage({
    destination: function (req, file, cb) {
      const dest = path.join(__dirname, '..', 'uploads', subfolder);
      ensureDir(dest);
      cb(null, dest);
    },
    filename: function (req, file, cb) {
      const ext = path.extname(file.originalname) || '';
      const safeBase = path
        .basename(file.originalname, ext)
        .replace(/[^a-zA-Z0-9_-]/g, '_');
      const unique = Date.now() + '-' + Math.round(Math.random() * 1e6);
      cb(null, `${unique}-${safeBase}${ext.toLowerCase()}`);
    },
  });
}

function fileFilter(req, file, cb) {
  const ok = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'].includes(file.mimetype);
  if (!ok) return cb(new Error('Only JPG/PNG/WEBP images are allowed'));
  cb(null, true);
}

const uploadPhoneImage = multer({ storage: makeStorage('phones'), fileFilter });
const uploadAccessoryImage = multer({ storage: makeStorage('accessories'), fileFilter });

module.exports = { uploadPhoneImage, uploadAccessoryImage };
