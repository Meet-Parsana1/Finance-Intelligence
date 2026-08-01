const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
      name: {
            type: String,
            required: true,
      },
      email: {
            type: String,
            required: true,
            unique: true,
      },
      password: {
            type: String,
            required: true,
      },
      passwordResetToken: {
            type: String,
            default: null,
      },
      passwordResetExpiresAt: {
            type: Date,
            default: null,
      },
      accountType: {
            type: String,
            enum: ['student', 'salaried', 'msme'],
            default: 'salaried',
      },
      createdAt: {
            type: Date,
            default: Date.now,
      },
});

module.exports = mongoose.model('User', userSchema);
