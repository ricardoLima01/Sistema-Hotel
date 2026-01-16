const { Reserva, Cliente, Quarto } = require('../models');
const { Op } = require('sequelize');

const calcularValorTotal = (dataEntrada, dataSaida, valorDiaria) => {
  // Corrigir problema de timezone - usar apenas a parte da data
  const parseDate = (dateInput) => {
    const dateStr = dateInput instanceof Date ? dateInput.toISOString() : String(dateInput);
    const [datePart] = dateStr.split('T');
    const [year, month, day] = datePart.split('-').map(Number);
    return new Date(year, month - 1, day);
  };
  
  const entrada = parseDate(dataEntrada);
  const saida = parseDate(dataSaida);
  const diffTime = Math.abs(saida - entrada);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays * parseFloat(valorDiaria);
};

const verificarDisponibilidade = async (quartoId, dataEntrada, dataSaida, reservaId = null) => {
  const where = {
    quartoId,
    status: 'Confirmada',
    [Op.or]: [
      {
        dataEntrada: {
          [Op.between]: [dataEntrada, dataSaida]
        }
      },
      {
        dataSaida: {
          [Op.between]: [dataEntrada, dataSaida]
        }
      },
      {
        [Op.and]: [
          { dataEntrada: { [Op.lte]: dataEntrada } },
          { dataSaida: { [Op.gte]: dataSaida } }
        ]
      }
    ]
  };

  if (reservaId) {
    where.id = { [Op.ne]: reservaId };
  }

  const conflitos = await Reserva.count({ where });
  return conflitos === 0;
};

exports.listar = async (req, res) => {
  try {
    const { status, clienteId, quartoId } = req.query;
    const where = {};

    if (status) {
      where.status = status;
    }

    if (clienteId) {
      where.clienteId = clienteId;
    }

    if (quartoId) {
      where.quartoId = quartoId;
    }

    const reservas = await Reserva.findAll({
      where,
      include: [
        { model: Cliente, as: 'cliente' },
        { model: Quarto, as: 'quarto' }
      ],
      order: [['dataEntrada', 'DESC']]
    });

    res.json(reservas);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao listar reservas', error: error.message });
  }
};

exports.buscarPorId = async (req, res) => {
  try {
    const { id } = req.params;
    const reserva = await Reserva.findByPk(id, {
      include: [
        { model: Cliente, as: 'cliente' },
        { model: Quarto, as: 'quarto' }
      ]
    });

    if (!reserva) {
      return res.status(404).json({ message: 'Reserva não encontrada' });
    }

    res.json(reserva);
  } catch (error) {
    res.status(500).json({ message: 'Erro ao buscar reserva', error: error.message });
  }
};

exports.criar = async (req, res) => {
  try {
    const { clienteId, quartoId, dataEntrada, dataSaida, observacoes } = req.body;

    if (!clienteId || !quartoId || !dataEntrada || !dataSaida) {
      return res.status(400).json({ 
        message: 'Campos obrigatórios: clienteId, quartoId, dataEntrada, dataSaida' 
      });
    }

    const cliente = await Cliente.findByPk(clienteId);
    if (!cliente) {
      return res.status(404).json({ message: 'Cliente não encontrado' });
    }

    const quarto = await Quarto.findByPk(quartoId);
    if (!quarto) {
      return res.status(404).json({ message: 'Quarto não encontrado' });
    }

    if (!quarto.disponivel) {
      return res.status(400).json({ message: 'Quarto não está disponível' });
    }

    const entrada = new Date(dataEntrada);
    const saida = new Date(dataSaida);

    if (saida <= entrada) {
      return res.status(400).json({ 
        message: 'Data de saída deve ser posterior à data de entrada' 
      });
    }

    const disponivel = await verificarDisponibilidade(quartoId, entrada, saida);
    if (!disponivel) {
      return res.status(400).json({ 
        message: 'Quarto não está disponível no período selecionado' 
      });
    }

    const valorTotal = calcularValorTotal(entrada, saida, quarto.valorDiaria);

    const reserva = await Reserva.create({
      clienteId,
      quartoId,
      dataEntrada: entrada,
      dataSaida: saida,
      valorTotal,
      observacoes,
      status: 'Confirmada'
    });

    // Marcar quarto como indisponível quando reserva é confirmada
    await quarto.update({ disponivel: false });

    const reservaCompleta = await Reserva.findByPk(reserva.id, {
      include: [
        { model: Cliente, as: 'cliente' },
        { model: Quarto, as: 'quarto' }
      ]
    });

    res.status(201).json({ message: 'Reserva criada com sucesso', reserva: reservaCompleta });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao criar reserva', error: error.message });
  }
};

exports.atualizar = async (req, res) => {
  try {
    const { id } = req.params;
    const { clienteId, quartoId, dataEntrada, dataSaida, status, observacoes } = req.body;

    const reserva = await Reserva.findByPk(id);
    if (!reserva) {
      return res.status(404).json({ message: 'Reserva não encontrada' });
    }

    // Guardar o ID do quarto anterior para liberar depois se necessário
    const quartoAnteriorId = reserva.quartoId;
    const trocouQuarto = quartoId && parseInt(quartoId) !== parseInt(quartoAnteriorId);

    let valorTotal = reserva.valorTotal;
    let quarto = await Quarto.findByPk(reserva.quartoId);

    if (dataEntrada || dataSaida || quartoId) {
      const entrada = dataEntrada ? new Date(dataEntrada) : new Date(reserva.dataEntrada);
      const saida = dataSaida ? new Date(dataSaida) : new Date(reserva.dataSaida);
      const qId = quartoId || reserva.quartoId;

      if (saida <= entrada) {
        return res.status(400).json({ 
          message: 'Data de saída deve ser posterior à data de entrada' 
        });
      }

      if (trocouQuarto) {
        quarto = await Quarto.findByPk(quartoId);
        if (!quarto) {
          return res.status(404).json({ message: 'Quarto não encontrado' });
        }
      }

      const disponivel = await verificarDisponibilidade(qId, entrada, saida, id);
      if (!disponivel) {
        return res.status(400).json({ 
          message: 'Quarto não está disponível no período selecionado' 
        });
      }

      valorTotal = calcularValorTotal(entrada, saida, quarto.valorDiaria);
    }

    // Determinar o status final
    const statusFinal = status || reserva.status;

    await reserva.update({
      clienteId: clienteId || reserva.clienteId,
      quartoId: quartoId || reserva.quartoId,
      dataEntrada: dataEntrada || reserva.dataEntrada,
      dataSaida: dataSaida || reserva.dataSaida,
      valorTotal,
      status: statusFinal,
      observacoes: observacoes !== undefined ? observacoes : reserva.observacoes
    });

    // Se trocou de quarto, liberar o quarto anterior
    if (trocouQuarto) {
      const quartoAnterior = await Quarto.findByPk(quartoAnteriorId);
      if (quartoAnterior) {
        await quartoAnterior.update({ disponivel: true });
      }
      // Marcar o novo quarto como indisponível se a reserva estiver confirmada
      if (statusFinal === 'Confirmada') {
        await quarto.update({ disponivel: false });
      }
    }

    // Atualizar disponibilidade do quarto baseado no status (quando não trocou de quarto)
    if (!trocouQuarto && status) {
      const quartoAtual = await Quarto.findByPk(reserva.quartoId);
      if (quartoAtual) {
        if (status === 'Confirmada') {
          await quartoAtual.update({ disponivel: false });
        } else if (status === 'Cancelada' || status === 'Concluída') {
          await quartoAtual.update({ disponivel: true });
        }
      }
    }

    const reservaAtualizada = await Reserva.findByPk(id, {
      include: [
        { model: Cliente, as: 'cliente' },
        { model: Quarto, as: 'quarto' }
      ]
    });

    res.json({ message: 'Reserva atualizada com sucesso', reserva: reservaAtualizada });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao atualizar reserva', error: error.message });
  }
};

exports.excluir = async (req, res) => {
  try {
    const { id } = req.params;
    const reserva = await Reserva.findByPk(id);

    if (!reserva) {
      return res.status(404).json({ message: 'Reserva não encontrada' });
    }

    // Liberar o quarto ao excluir a reserva confirmada
    if (reserva.status === 'Confirmada') {
      const quarto = await Quarto.findByPk(reserva.quartoId);
      if (quarto) {
        await quarto.update({ disponivel: true });
      }
    }

    await reserva.destroy();
    res.json({ message: 'Reserva excluída com sucesso' });
  } catch (error) {
    res.status(500).json({ message: 'Erro ao excluir reserva', error: error.message });
  }
};

