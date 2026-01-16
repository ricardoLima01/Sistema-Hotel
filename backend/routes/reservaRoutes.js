const express = require('express');
const router = express.Router();
const reservaController = require('../controllers/reservaController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, reservaController.listar);
router.get('/:id', authMiddleware, reservaController.buscarPorId);
router.post('/', authMiddleware, reservaController.criar);
router.put('/:id', authMiddleware, reservaController.atualizar);
router.delete('/:id', authMiddleware, reservaController.excluir);

module.exports = router;

