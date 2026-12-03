const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { uploadBufferToCloudinary } = require('../services/cloudinaryService');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'secret_key_default', {
    expiresIn: process.env.JWT_EXPIRES_IN || '24h',
  });
};

const formatUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  avatar: user.avatar || '',
});

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({
        status: 'fail',
        message: 'El correo electrónico ya está registrado',
      });
    }

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    res.status(201).json({
      status: 'success',
      token,
      data: {
        user: formatUser(user),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        status: 'fail',
        message: 'Por favor proporcione correo y contraseña',
      });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        status: 'fail',
        message: 'Correo o contraseña incorrectos',
      });
    }

    const token = generateToken(user._id);

    res.status(200).json({
      status: 'success',
      token,
      data: {
        user: formatUser(user),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        status: 'fail',
        message: 'Usuario no encontrado',
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        user: formatUser(user),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({
        status: 'fail',
        message: 'Usuario no encontrado',
      });
    }

    if (typeof req.body.name === 'string' && req.body.name.trim()) {
      user.name = req.body.name.trim();
    }

    if (req.file) {
      const publicId = `user_${user._id}`;
      const uploaded = await uploadBufferToCloudinary(req.file.buffer, {
        folder: 'tienda-moda/avatars',
        public_id: publicId,
        overwrite: true,
        invalidate: true,
      });
      user.avatar = `${uploaded.secure_url}?v=${Date.now()}`;
      user.avatarPublicId = uploaded.public_id;
    }

    await user.save();

    res.status(200).json({
      status: 'success',
      data: {
        user: formatUser(user),
      },
    });
  } catch (error) {
    next(error);
  }
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        status: 'fail',
        message: 'Debes proporcionar la contraseña actual y la nueva contraseña',
      });
    }

    if (String(newPassword).length < 6) {
      return res.status(400).json({
        status: 'fail',
        message: 'La nueva contraseña debe tener al menos 6 caracteres',
      });
    }

    const user = await User.findById(req.user.id).select('+password');
    if (!user) {
      return res.status(404).json({
        status: 'fail',
        message: 'Usuario no encontrado',
      });
    }

    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        status: 'fail',
        message: 'La contraseña actual es incorrecta',
      });
    }

    user.password = newPassword;
    await user.save();

    res.status(200).json({
      status: 'success',
      message: 'Contraseña actualizada correctamente',
    });
  } catch (error) {
    next(error);
  }
};