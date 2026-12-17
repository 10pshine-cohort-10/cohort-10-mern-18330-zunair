const jwt = require('jsonwebtoken');
const GlobalError = require('../utils/GlobalError');
const env = require('../config/env');

const AuthenticationMiddleware = (req, res, next) => {
  const authheader = req.headers.authorization;

  if (!authheader || !authheader.startsWith('Bearer ')) {
    return next(new GlobalError('Unauthorized', 401));
  }

  const token = authheader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, env.jwtSecret);

    req.user = {
      id: decoded.id,
      email: decoded.email,
    };

    next();
  } catch {
    return next(new GlobalError('Invalid token', 401));
  }
};

module.exports = AuthenticationMiddleware;
