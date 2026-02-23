'use client';
import { useEffect, useRef } from 'react';
import { Produto } from '@/models/Produto';
import Image from 'next/image';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  produto: Produto;
}

export default function ModalDetalhe({ isOpen, onClose, produto }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);
  const precoFormatado = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(parseFloat(produto.preco));

  // Foco no modal ao abrir
  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus();
    }
  }, [isOpen]);

  // Fechar com ESC
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white text-lime-600 rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
        tabIndex={-1}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 id="modal-title" className="text-xl text-lime-600 font-bold">{produto.nome}</h2>
          <button onClick={onClose} className="text-2xl" aria-label="Fechar">&times;</button>
        </div>
        <div className="relative h-48 mb-4">
          <Image
            src={produto.imagem || '/placeholder.jpg'}
            alt={produto.nome}
            fill
            className="object-contain"
          />
        </div>
        <p><strong>Código:</strong> {produto.codigo}</p>
        <p><strong>Referência:</strong> {produto.referencia}</p>
        <p><strong>Preço:</strong> {precoFormatado}</p>
        <p className="mt-2"><strong>Descrição:</strong> {produto.descricao}</p>
        <button
          onClick={onClose}
          className="mt-4 bg-lime-600 text-white px-4 py-2 rounded hover:bg-gray-700"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}