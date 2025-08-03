import jwt from 'jsonwebtoken';

const SECRET = 'your-sso-secret'; // Keep this in Railway ENV

export const generateToken = (user) => {
  return jwt.sign({
    sub: user.id,
    email: user.email,
    name: user.name
  }, SECRET, { expiresIn: '30m' });
};

export const verifyToken = (token) => jwt.verify(token, SECRET);
