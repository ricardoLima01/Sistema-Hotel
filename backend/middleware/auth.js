const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ message: 'Token não fornecido. Acesso negado.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'seu_secret_key_aqui');
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido. Acesso negado.' });
  }
};

module.exports = authMiddleware;

