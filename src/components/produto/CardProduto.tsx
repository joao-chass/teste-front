'use client';
import { Produto } from '@/models/Produto';
import { useFavoritesStore } from '@/store/favoritesStore';
import Image from 'next/image';
import { useState } from 'react';
import ModalDetalhe from './ModalDetalhe';

interface Props {
  produto: Produto;
}

export default function CardProduto({ produto }: Props) {
  const [modalOpen, setModalOpen] = useState(false);
  const { toggleFavorite, isFavorite } = useFavoritesStore();
  const favorito = isFavorite(produto.codigo);

  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(parseFloat(produto.preco));

  return (
    <>
      <div className="border rounded-lg p-4 shadow hover:shadow-lg transition">
        <div className="relative h-40 mb-2">
          <Image
            src={produto.imagem || '/placeholder.jpg'}
            alt={produto.nome}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 300px"
          />
        </div>
        <h3 className="font-bold  text-gray-600 truncate">{produto.nome}</h3>
        <p className="text-sm text-gray-600">Cód: {produto.codigo}</p>
        <p className="text-lg font-semibold text-green-600">{precoFormatado}</p>
        {produto.codigo === '3419' && ( // Exemplo de selo "EXCLUSIVO" – você pode definir uma lógica, talvez baseado em algum campo. Coloquei fixo para demonstração.
          <span className="inline-block bg-yellow-400 text-xs px-2 py-1 rounded mt-1">EXCLUSIVO!</span>
        )}
        <div className="flex justify-between items-center mt-3">
          <button
            onClick={() => toggleFavorite(produto.codigo)}
            className="text-2xl"
            aria-label={favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
          >
            {favorito ? '❤️' : '🤍'}
          </button>
          <button
            onClick={() => setModalOpen(true)}
            className="bg-lime-500 text-white px-4 py-2 rounded hover:bg-lime-700"
          >
            CONFIRA
          </button>
        </div>
      </div>
      <ModalDetalhe
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        produto={produto}
      />
    </>
  );
}