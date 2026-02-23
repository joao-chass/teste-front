import { create } from 'zustand';
import Cookies from 'js-cookie';
import api from '@/services/axios-interceptor';
import { AxiosError } from 'axios';

interface AuthState {
  token: string | null;
  user:   null;
  login: (email: string, senha: string, remember: boolean) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: Cookies.get('token') || null,
  user: null,
  isLoading: false,
  error: null,
  login: async (email, senha, remember) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/login/acessar', { email, senha });
      // Exemplo de resposta: { status:1, token_de_acesso, dados_usuario }
      if (response.data.status === 1) {
        const token = response.data.token_de_acesso;
        const user = response.data.dados_usuario;
        // Salvar cookie
        const expiry = remember ? 30 : 1; // dias
        Cookies.set('token', token, { expires: expiry, path: '/' });
        set({ token, user, isLoading: false });
      } else {
        set({ error: response.data.message || 'Erro no login', isLoading: false });
      }
    } catch (error: unknown) {
        const err = error as AxiosError<{ message?: string }>;

      set({
        error: err.response?.data?.message || 'Falha na conexão',
        isLoading: false,
      });
    }
  },
  logout: () => {
    Cookies.remove('token');
    set({ token: null, user: null });
  },
}));