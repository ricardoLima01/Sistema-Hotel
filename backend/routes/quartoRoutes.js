const express = require('express');
const router = express.Router();
const quartoController = require('../controllers/quartoController');
const authMiddleware = require('../middleware/auth');

router.get('/', authMiddleware, quartoController.listar);
router.get('/:id', authMiddleware, quartoController.buscarPorId);
router.post('/', authMiddleware, quartoController.criar);
router.put('/:id', authMiddleware, quartoController.atualizar);
router.delete('/:id', authMiddleware, quartoController.excluir);

module.exports = router;

