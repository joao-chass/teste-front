import { Metadata } from 'next';
import ProdutosClient from './ProdutosClient';
import Navbar from '@/components/layout/Navbar';

export const metadata: Metadata = {
  title: 'Produtos - Minha Loja',
  description: 'Lista de produtos disponíveis',
};

export default function ProdutosPage() {
  return (
    <div className=" bg-white">
   <Navbar />
  <ProdutosClient />;
  </div>
  )
  
}