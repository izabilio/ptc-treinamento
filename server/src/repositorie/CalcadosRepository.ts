import prisma from '../database';

export class CalcadosRepository {
  
  // 1. Buscar por tam
  async buscarPorTamanho(tamanho: number) {
    return await prisma.calcado.findMany({
      where: {
        tamanho: tamanho
      }
    });
  }

  // 2. Filtrar por marca
  async buscarPorMarca(marca: string) {
    return await prisma.calcado.findMany({
      where: {
        marca: marca
      }
    });
  }

  // 3. Contagem total de pares no estoque
  async contarTotalEstoque() {
    const resultado = await prisma.calcado.aggregate({
      _sum: {
        quantidade_em_estoque: true
      }
    });
    return resultado._sum.quantidade_em_estoque || 0;
  }
}