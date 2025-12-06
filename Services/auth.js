const jwt = require('jsonwebtoken');
const userDao = require('../Dao/user');

const SESSION_tokenSECRET = process.env.SESSION_tokenSECRET || "your-secret-key";
const SESSION_refreshTokenSECRET = process.env.SESSION_refreshTokenSECRET || "your-refresh-secret-key";
const TOKEN_EXPIRY = '7d';
const REFRESH_TOKEN_EXPIRY = '30d';

// Generate access token
const generateAccessToken = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
    userName: user.name
  };
  
  return jwt.sign(payload, SESSION_tokenSECRET, { expiresIn: TOKEN_EXPIRY });
};

// Generate refresh token
const generateRefreshToken = (user) => {
  const payload = {
    id: user._id,
    email: user.email
  };
  
  return jwt.sign(payload, SESSION_refreshTokenSECRET, { expiresIn: REFRESH_TOKEN_EXPIRY });
};

// Register new user
const registerUser = async (userData) => {
  try {
    // Check if email already exists
    const emailExists = await userDao.emailExists(userData.email);
    if (emailExists) {
      throw { status: 400, message: 'Email already registered' };
    }
    
    // Create user
    const user = await userDao.createUser(userData);
    
    // Generate tokens
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    
    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      },
      accessToken,
      refreshToken
    };
  } catch (error) {
    throw error;
  }
};

// Login user
const loginUser = async (email, password) => {
  console.log('=== AUTH SERVICE loginUser ===');
  console.log('Looking for user with email:', email);
  try {
    // Find user by email
    const user = await userDao.findUserByEmail(email);
    console.log('User found:', user ? 'Yes' : 'No');
    if (!user) {
      console.log('User not found in database');
      throw { status: 401, message: 'Invalid email or password' };
    }
    
    console.log('User ID:', user._id);
    console.log('User name:', user.name);
    console.log('User isActive:', user.isActive);
    
    // Check if user is active
    if (!user.isActive) {
      console.log('User account is deactivated');
      throw { status: 401, message: 'Account is deactivated' };
    }
    
    // Compare password
    console.log('Comparing password...');
    const isMatch = await user.comparePassword(password);
    console.log('Password match:', isMatch);
    if (!isMatch) {
      console.log('Password does not match');
      throw { status: 401, message: 'Invalid email or password' };
    }
    
    // Generate tokens
    console.log('Generating tokens...');
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    console.log('Tokens generated successfully');
    
    return {
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      },
      accessToken,
      refreshToken
    };
  } catch (error) {
    console.error('=== AUTH SERVICE loginUser ERROR ===');
    console.error('Error:', error);
    throw error;
  }
};

// Get user profile
const getUserProfile = async (userId) => {
  try {
    const user = await userDao.findUserById(userId);
    if (!user) {
      throw { status: 404, message: 'User not found' };
    }
    
    return {
      id: user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    };
  } catch (error) {
    throw error;
  }
};

// Verify token and get user data
const verifyAndGetUser = async (token) => {
  try {
    const decoded = jwt.verify(token, SESSION_tokenSECRET);
    const user = await userDao.findUserById(decoded.id);
    
    if (!user) {
      throw { status: 404, message: 'User not found' };
    }
    
    return {
      id: user._id,
      name: user.name,
      email: user.email
    };
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      throw { status: 401, message: 'Invalid token' };
    }
    if (error.name === 'TokenExpiredError') {
      throw { status: 401, message: 'Token expired' };
    }
    throw error;
  }
};

// Refresh access token
const refreshAccessToken = async (refreshToken) => {
  try {
    const decoded = jwt.verify(refreshToken, SESSION_refreshTokenSECRET);
    const user = await userDao.findUserById(decoded.id);
    
    if (!user) {
      throw { status: 404, message: 'User not found' };
    }
    
    const accessToken = generateAccessToken(user);
    
    return {
      accessToken,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    };
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      throw { status: 401, message: 'Invalid refresh token' };
    }
    if (error.name === 'TokenExpiredError') {
      throw { status: 401, message: 'Refresh token expired' };
    }
    throw error;
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  verifyAndGetUser,
  refreshAccessToken
};
