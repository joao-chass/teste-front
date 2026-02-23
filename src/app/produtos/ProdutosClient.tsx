'use client';
import { useState, useMemo } from 'react';
import { useProdutos } from '@/hooks/useProdutos';
import { useFavoritesStore } from '@/store/favoritesStore';
import CardProduto from '@/components/produto/CardProduto';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useDebounce } from '@/hooks/useDebounce';
import SkeletonCard from '@/components/ui/SkeletonCard';

type SortOption = 'nome-asc' | 'nome-desc' | 'preco-asc' | 'preco-desc';

export default function ProdutosPage() {
  const [searchNome, setSearchNome] = useState('');
  const [searchCodigo, setSearchCodigo] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('nome-asc');
  const { showOnlyFavorites, setShowOnlyFavorites } = useFavoritesStore();
  
  const debouncedNome = useDebounce(searchNome, 400);
  const debouncedCodigo = useDebounce(searchCodigo, 400);
  
  const { produtos, isLoading, error, refetch, hasMore, loadMore, isFetching } = useProdutos(
    debouncedNome,
    debouncedCodigo
  );

  const favorites = useFavoritesStore((state) => state.favorites);
  
  const produtosFiltrados = useMemo(() => {
    let lista = produtos;
    if (showOnlyFavorites) {
      lista = lista.filter((p) => favorites.includes(p.codigo));
    }
    // ordenação
    return lista.sort((a, b) => {
      if (sortBy === 'nome-asc') return a.nome.localeCompare(b.nome);
      if (sortBy === 'nome-desc') return b.nome.localeCompare(a.nome);
      if (sortBy === 'preco-asc') return parseFloat(a.preco) - parseFloat(b.preco);
      if (sortBy === 'preco-desc') return parseFloat(b.preco) - parseFloat(a.preco);
      return 0;
    });
  }, [produtos, showOnlyFavorites, favorites, sortBy]);

  if (isLoading) return <div className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"><SkeletonCard /><SkeletonCard />...</div>;
  if (error) return <div className="p-8">Erro: {error.message} <Button onClick={() => refetch()}>Tentar novamente</Button></div>;

  return (
    <div className="container mx-auto p-4 bg-white">
     
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <Input
          placeholder="Buscar por nome"
          value={searchNome}
          onChange={(e) => setSearchNome(e.target.value)}
        />
        <Input
          placeholder="Buscar por código"
          value={searchCodigo}
          onChange={(e) => setSearchCodigo(e.target.value)}
        />
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="placeholder:text-lime-400
          text-lime-400
          w-full px-3 py-2 border rounded-full shadow-sm  bg-white
          focus:outline-none focus:ring-2 focus:ring-lime-500 focus:border-llime-500"
        >
          <option value="nome-asc">Nome A-Z</option>
          <option value="nome-desc">Nome Z-A</option>
          <option value="preco-asc">Preço menor-maior</option>
          <option value="preco-desc">Preço maior-menor</option>
        </select>
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={showOnlyFavorites}
            onChange={(e) => setShowOnlyFavorites(e.target.checked)}
          />
          Mostrar apenas favoritos
        </label>
      </div>

      {produtosFiltrados.length === 0 ? (
        <div className="text-center py-10">Nenhum produto encontrado.</div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {produtosFiltrados.map((produto) => (
              <CardProduto key={produto.codigo} produto={produto} />
            ))}
          </div>
          {hasMore && (
            <div className="text-center mt-6">
              <Button onClick={loadMore} disabled={isFetching}>
                {isFetching ? 'Carregando...' : 'Carregar mais'}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}