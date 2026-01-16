const { Cliente, Reserva } = require('../models');

exports.listar = async (req, res) => {
  try {
    const clientes = await Cliente.findAll({
      order: [['nome', 'ASC']]
    });
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar clientes', error: error.message });
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const cliente = await Cliente.findByPk(id, {
      include: [{ model: Reserva, as: 'reservas' }]
    });

    if (!cliente) {
      return res.status(404).json({ message: 'Cliente não encontrado' });
    }

    res.json(cliente);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar cliente', error: error.message });
  }
};

exports.criar = async (req, res) => {
  try {
    const { nome, cpf, email, telefone, endereco } = req.body;

    if (!nome || !cpf || !email || !telefone) {
      return res.status(400).json({ message: 'Campos obrigatórios: nome, cpf, email, telefone' });
    }

    const clienteExistente = await Cliente.findOne({ where: { cpf } });
    if (clienteExistente) {
      return res.status(400).json({ message: 'CPF já cadastrado' });
    }

    const cliente = await Cliente.create({ nome, cpf, email, telefone, endereco });
    res.status(201).json({ message: 'Cliente criado com sucesso', cliente });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar cliente', error: error.message });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, cpf, email, telefone, endereco } = req.body;

    const cliente = await Cliente.findByPk(id);
    if (!cliente) {
      return res.status(404).json({ message: 'Cliente não encontrado' });
    }

    if (cpf && cpf !== cliente.cpf) {
      const cpfExistente = await Cliente.findOne({ where: { cpf } });
      if (cpfExistente) {
        return res.status(400).json({ message: 'CPF já cadastrado' });
      }
    }

    await cliente.update({ nome, cpf, email, telefone, endereco });
    res.json({ message: 'Cliente atualizado com sucesso', cliente });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar cliente', error: error.message });
  }
};

exports.excluir = async (req, res) => {
  try {
    const { id } = req.params;
    const cliente = await Cliente.findByPk(id);

    if (!cliente) {
      return res.status(404).json({ message: 'Cliente não encontrado' });
    }

    const reservas = await Reserva.count({ where: { clienteId: id } });
    if (reservas > 0) {
      return res.status(400).json({ 
        message: 'Não é possível excluir cliente com reservas cadastradas' 
      });
    }

    await cliente.destroy();
    res.json({ message: 'Cliente excluído com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao excluir cliente', error: error.message });
  }
};

