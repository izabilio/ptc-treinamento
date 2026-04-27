import { Request, Response } from 'express';
import prisma from '@database'; 
import { CalcadosRepository } from '../repositorie/CalcadosRepository';

const repository = new CalcadosRepository();

export class CalcadosController {
  
  async create(req: Request, res: Response) {
    try {
      const { nome_produto, cor, marca, tamanho, preco, quantidade_em_estoque } = req.body;

      const novoCalcado = await prisma.calcado.create({
        data: {
          nome_produto,
          cor,
          marca,
          tamanho,
          preco,
          quantidade_em_estoque
        }
      });

      return res.status(201).json(novoCalcado);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao cadastrar calçado." });
    }
  }

  async read(req: Request, res: Response) {
    try {
      const calcados = await prisma.calcado.findMany();
      return res.status(200).json(calcados);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar calçados." });
    }
  }
  async readById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const calcado = await prisma.calcado.findUnique({
        where: { id: Number(id) }
      });

      if (!calcado) {
        return res.status(404).json({ error: "Calçado não encontrado no estoque." });
      }

      return res.status(200).json(calcado);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar o calçado." });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nome_produto, cor, marca, tamanho, preco, quantidade_em_estoque } = req.body;

      const calcadoAtualizado = await prisma.calcado.update({
        where: { id: Number(id) },
        data: {
          nome_produto,
          cor,
          marca,
          tamanho,
          preco,
          quantidade_em_estoque
        }
      });

      return res.status(200).json(calcadoAtualizado);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao atualizar calçado." });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      await prisma.calcado.delete({
        where: { id: Number(id) }
      });

      return res.status(204).send();
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao excluir calçado." });
    }
  }
  // DESAFIO EXTRA!!

  async buscarPorTamanho(req: Request, res: Response) {
    try {
      const { tamanho } = req.params;
      const calcados = await repository.buscarPorTamanho(Number(tamanho));
      return res.status(200).json(calcados);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar calçados por tamanho." });
    }
  }

  async buscarPorMarca(req: Request, res: Response) {
    try {
      const { marca } = req.params;
      const calcados = await repository.buscarPorMarca(marca);
      return res.status(200).json(calcados);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao buscar calçados por marca." });
    }
  }

  async contarEstoque(req: Request, res: Response) {
    try {
      const total = await repository.contarTotalEstoque();
      return res.status(200).json({ total_pares_em_estoque: total });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Erro ao contar total do estoque." });
    }
  }
}