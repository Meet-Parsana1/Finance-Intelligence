const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

// REGISTER
exports.registerUser = async (req, res) => {
      try {
            const { name, email, password, accountType } = req.body;

            const existingUser = await User.findOne({ email });

            if (existingUser) {
                  return res.status(400).json({
                        message: 'User already exists',
                  });
            }

            const salt = await bcrypt.genSalt(10);

            const hashedPassword = await bcrypt.hash(password, salt);

            const user = await User.create({
                  name,
                  email,
                  password: hashedPassword,
                  accountType,
            });

            res.status(201).json({
                  message: 'User registered successfully',
            });
      } catch (error) {
            res.status(500).json({
                  message: 'Server error',
            });
      }
};

// LOGIN
exports.loginUser = async (req, res) => {
      try {
            const { email, password } = req.body;

            const user = await User.findOne({ email });

            if (!user) {
                  return res.status(400).json({
                        message: 'Invalid credentials',
                  });
            }

            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) {
                  return res.status(400).json({
                        message: 'Invalid credentials',
                  });
            }

            const token = jwt.sign(
                  {
                        id: user._id,
                        role: user.accountType,
                  },
                  process.env.JWT_SECRET,
                  { expiresIn: '7d' },
            );

            res.json({
                  token,
                  user: {
                        id: user._id,
                        name: user.name,
                        email: user.email,
                        role: user.accountType,
                  },
            });
      } catch (error) {
            res.status(500).json({
                  message: 'Server error',
            });
      }
};

exports.requestPasswordReset = async (req, res) => {
      try {
            const email = String(req.body.email || '').trim();
            const clientOrigin = String(req.body.clientOrigin || '').trim();

            const genericResponse = {
                  message: 'If an account exists for this email, password reset instructions have been generated.',
            };

            if (!email) {
                  return res.status(200).json(genericResponse);
            }

            const user = await User.findOne({ email });

            if (!user) {
                  return res.status(200).json(genericResponse);
            }

            const resetToken = crypto.randomBytes(32).toString('hex');
            const hashedResetToken = crypto.createHash('sha256').update(resetToken).digest('hex');
            const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

            user.passwordResetToken = hashedResetToken;
            user.passwordResetExpiresAt = expiresAt;
            await user.save();

            const normalizedClientOrigin =
                  clientOrigin && /^https?:\/\//i.test(clientOrigin) ? clientOrigin.replace(/\/$/, '') : '';

            const resetUrl = normalizedClientOrigin
                  ? `${normalizedClientOrigin}/reset-password.html?token=${resetToken}`
                  : null;

            return res.status(200).json({
                  ...genericResponse,
                  resetUrl,
            });
      } catch (error) {
            res.status(500).json({
                  message: 'Server error',
            });
      }
};

exports.resetPassword = async (req, res) => {
      try {
            const token = String(req.body.token || '').trim();
            const password = String(req.body.password || '');

            if (!token || password.length < 8) {
                  return res.status(400).json({
                        message: 'A valid reset token and password are required.',
                  });
            }

            const hashedResetToken = crypto.createHash('sha256').update(token).digest('hex');

            const user = await User.findOne({
                  passwordResetToken: hashedResetToken,
                  passwordResetExpiresAt: { $gt: new Date() },
            });

            if (!user) {
                  return res.status(400).json({
                        message: 'This password reset link is invalid or has expired.',
                  });
            }

            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(password, salt);

            user.password = hashedPassword;
            user.passwordResetToken = null;
            user.passwordResetExpiresAt = null;

            await user.save();

            res.json({
                  message: 'Password reset successful. You can now log in with your new password.',
            });
      } catch (error) {
            res.status(500).json({
                  message: 'Server error',
            });
      }
};
