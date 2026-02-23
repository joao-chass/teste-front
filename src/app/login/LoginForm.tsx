'use client';
import { useState } from 'react';

import { useRouter } from 'next/navigation';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { useAuthStore } from '@/store/authStore';


export default function LoginPage() {
  const [email, setEmail] = useState('dinamica');
  const [senha, setSenha] = useState('123');
  const [remember, setRemember] = useState(false);
  const { login, isLoading, error } = useAuthStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(email, senha, remember);
    if (useAuthStore.getState().token) {
      router.push('/produtos');
    }
  };

  return (
    <div
     className="min-h-screen flex items-center justify-center flex-col"
    style={{ 
      backgroundImage: "url('/image/background.png')",
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}
    >
      <h1 className='text-lime-500 text-2xl'>Bem-vindo ao Innovation Brindes</h1>
      <br />
      <br />
      <form onSubmit={handleSubmit} className="bg-lime-500 p-38 rounded shadow-md w-150 ">
       
        {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4">{error}</div>}
        <div className="mb-4">
          <label className="block mb-1">Email</label>
          <Input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1">Senha</label>
          <Input
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />
        </div>
        <div className="flex items-center justify-between mb-6">
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
              className="mr-2 bg-white"
            />
            Manter logado
          </label>
          <a href="#" className="text-sm text-white hover:underline">Esqueceu a senha?</a>
        </div>
        <Button type="submit" disabled={isLoading} className="w-full">
          {isLoading ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>
    </div>
  );
}