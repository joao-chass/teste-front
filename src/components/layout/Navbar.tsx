'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { token, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <nav className="bg-lime-500 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
        <Image src="/image/logo.png" 
        alt="innovation brindes llogo"  
          width={120}            
          height={40}  
        />
        

          <div className="hidden md:flex space-x-6">
            {token ? (
              <>
                <Link href="/produtos" className="text-white hover:text-lime-100 transition">
                  Produtos
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-white hover:text-lime-100 transition"
                >
                  Sair
                </button>
              </>
            ) : (
              <Link href="/login" className="text-white hover:text-lime-100 transition">
                Login
              </Link>
            )}
          </div>

          {/* Botão do menu mobile */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white focus:outline-none"
            aria-label="Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Menu mobile */}
        {isMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {token ? (
              <>
                <Link
                  href="/produtos"
                  className="block text-white hover:text-lime-100 transition py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Produtos
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMenuOpen(false);
                  }}
                  className="block w-full text-left text-white hover:text-lime-100 transition py-2"
                >
                  Sair
                </button>
              </>
            ) : (
              <Link
                href="/login"
                className="block text-white hover:text-lime-100 transition py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}