const authService = require('../Services/auth');

// Register new user
const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    
    // Validate required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Name, email and password are required'
      });
    }
    
    // Validate email format
    const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid email address'
      });
    }
    
    // Validate password length
    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters'
      });
    }
    
    const result = await authService.registerUser({ name, email, password });
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: result
    });
  } catch (error) {
    console.error('Register error:', error);
    const status = error.status || 500;
    res.status(status).json({
      success: false,
      message: error.message || 'Registration failed'
    });
  }
};

// Login user
const login = async (req, res) => {
  console.log('=== BACKEND LOGIN REQUEST ===');
  console.log('Request body:', req.body);
  console.log('Request headers:', req.headers);
  try {
    const { email, password } = req.body;
    console.log('Email:', email);
    console.log('Password provided:', !!password);
    
    // Validate required fields
    if (!email || !password) {
      console.log('Validation failed - missing email or password');
      return res.status(400).json({
        success: false,
        message: 'Email and password are required'
      });
    }
    
    console.log('Calling authService.loginUser...');
    const result = await authService.loginUser(email, password);
    console.log('Login result:', { ...result, accessToken: '***', refreshToken: '***' });
    
    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result
    });
    console.log('=== BACKEND LOGIN SUCCESS ===');
  } catch (error) {
    console.error('=== BACKEND LOGIN ERROR ===');
    console.error('Error:', error);
    console.error('Error message:', error.message);
    console.error('Error status:', error.status);
    const status = error.status || 500;
    res.status(status).json({
      success: false,
      message: error.message || 'Login failed'
    });
  }
};

// Get user profile (protected route)
const getProfile = async (req, res) => {
  try {
    const userId = req.userId;
    
    const user = await authService.getUserProfile(userId);
    
    res.status(200).json({
      success: true,
      message: 'Profile fetched successfully',
      data: user
    });
  } catch (error) {
    console.error('Get profile error:', error);
    const status = error.status || 500;
    res.status(status).json({
      success: false,
      message: error.message || 'Failed to get profile'
    });
  }
};

// Verify token and get user details
const verifyToken = async (req, res) => {
  try {
    const token = req.headers['x-access-token'];
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided'
      });
    }
    
    const user = await authService.verifyAndGetUser(token);
    
    res.status(200).json({
      success: true,
      message: 'Token is valid',
      data: user
    });
  } catch (error) {
    console.error('Verify token error:', error);
    const status = error.status || 500;
    res.status(status).json({
      success: false,
      message: error.message || 'Token verification failed'
    });
  }
};

// Refresh access token
const refreshToken = async (req, res) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      return res.status(400).json({
        success: false,
        message: 'Refresh token is required'
      });
    }
    
    const result = await authService.refreshAccessToken(refreshToken);
    
    res.status(200).json({
      success: true,
      message: 'Token refreshed successfully',
      data: result
    });
  } catch (error) {
    console.error('Refresh token error:', error);
    const status = error.status || 500;
    res.status(status).json({
      success: false,
      message: error.message || 'Token refresh failed'
    });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  verifyToken,
  refreshToken
};
