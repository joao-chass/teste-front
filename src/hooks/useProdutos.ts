import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import api from '@/services/axios-interceptor';
import { Produto } from '@/models/Produto';

export const useProdutos = (filtroNome: string, filtroCodigo: string) => {
  const [page, setPage] = useState(1);
  const [itensPorPagina] = useState(20);

  const query = useQuery<Produto[]>({
    queryKey: ['produtos', filtroNome, filtroCodigo],
    queryFn: async () => {
      const response = await api.post('/produtos/listar', {
        nome_produto: filtroNome,
        codigo_produto: filtroCodigo,
      });
      return response.data; // array de produtos
    },
    staleTime: 5 * 60 * 1000,
  });

  const produtosFiltrados = query.data || [];
  const totalItens = produtosFiltrados.length;
  const paginated = produtosFiltrados.slice(0, page * itensPorPagina);
  const hasMore = paginated.length < totalItens;

  const loadMore = () => setPage((p) => p + 1);

  // Resetar página quando os filtros mudarem
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPage(1);
  }, [filtroNome, filtroCodigo]);

  return {
    ...query,
    produtos: paginated,
    hasMore,
    loadMore,
    totalItens,
  };
};