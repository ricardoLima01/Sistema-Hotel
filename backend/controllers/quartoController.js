const { Quarto, Reserva } = require('../models');
const { Op } = require('sequelize');

exports.listar = async (req, res) => {
  try {
    const { disponivel, tipo } = req.query;
    const where = {};

    if (disponivel !== undefined) {
      where.disponivel = disponivel === 'true';
    }

    if (tipo) {
      where.tipo = tipo;
    }

    const quartos = await Quarto.findAll({
      where,
      order: [['numero', 'ASC']]
    });
    res.json(quartos);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar quartos', error: error.message });
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const quarto = await Quarto.findByPk(id, {
      include: [{ model: Reserva, as: 'reservas' }]
    });

    if (!quarto) {
      return res.status(404).json({ message: 'Quarto não encontrado' });
    }

    res.json(quarto);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar quarto', error: error.message });
  }
};

exports.criar = async (req, res) => {
  try {
    const { numero, tipo, capacidade, valorDiaria, descricao } = req.body;

    if (!numero || !tipo || !valorDiaria) {
      return res.status(400).json({ 
        message: 'Campos obrigatórios: numero, tipo, valorDiaria' 
      });
    }

    const quartoExistente = await Quarto.findOne({ where: { numero } });
    if (quartoExistente) {
      return res.status(400).json({ message: 'Número de quarto já cadastrado' });
    }

    const quarto = await Quarto.create({
      numero,
      tipo,
      capacidade: capacidade || 1,
      valorDiaria,
      descricao,
      disponivel: true
    });

    res.status(201).json({ message: 'Quarto criado com sucesso', quarto });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar quarto', error: error.message });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { numero, tipo, capacidade, valorDiaria, disponivel, descricao } = req.body;

    const quarto = await Quarto.findByPk(id);
    if (!quarto) {
      return res.status(404).json({ message: 'Quarto não encontrado' });
    }

    if (numero && numero !== quarto.numero) {
      const numeroExistente = await Quarto.findOne({ where: { numero } });
      if (numeroExistente) {
        return res.status(400).json({ message: 'Número de quarto já cadastrado' });
      }
    }

    await quarto.update({
      numero,
      tipo,
      capacidade,
      valorDiaria,
      disponivel,
      descricao
    });

    res.json({ message: 'Quarto atualizado com sucesso', quarto });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar quarto', error: error.message });
  }
};

exports.excluir = async (req, res) => {
  try {
    const { id } = req.params;
    const quarto = await Quarto.findByPk(id);

    if (!quarto) {
      return res.status(404).json({ message: 'Quarto não encontrado' });
    }

    const reservas = await Reserva.count({ where: { quartoId: id } });
    if (reservas > 0) {
      return res.status(400).json({ 
        message: 'Não é possível excluir quarto com reservas cadastradas' 
      });
    }

    await quarto.destroy();
    res.json({ message: 'Quarto excluído com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao excluir quarto', error: error.message });
  }
};

