const express = require('express');
const multer = require('multer');
const router = express.Router();
const authController = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 3 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos de imagen'), false);
    }
  },
});

router.post('/register', authController.register);
router.post('/login', authController.login);
router
  .route('/profile')
  .get(protect, authController.getProfile)
  .put(protect, upload.single('avatar'), authController.updateProfile);

router.put('/password', protect, authController.changePassword);

module.exports = router;