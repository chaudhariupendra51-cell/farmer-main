import jwt from 'jsonwebtoken';

// Generate Access Token
export const generateAccessToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// Generate Refresh Token
export const generateRefreshToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRE,
  });
};

// Generate both tokens
export const generateTokens = (id, role) => {
  const accessToken = generateAccessToken(id, role);
  const refreshToken = generateRefreshToken(id, role);

  return { accessToken, refreshToken };
};
